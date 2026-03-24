from __future__ import annotations

import json
from datetime import datetime
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import urlopen

from app.data import ARTICLES, build_matches, build_teams, now_iso, today_iso
from app.integrations.base import ProviderMatch, ProviderNewsItem, ProviderTeam
from app.sync_config import ESPN_LEAGUE_NAMES


class ESPNProvider:
    base_url = "https://site.api.espn.com/apis/site/v2/sports/soccer"
    name = "espn"
    role = "Primary scoreboard and news source for football competitions."
    notes = [
        "Best fit for scoreboards, summaries, and editorial news feeds.",
        "Should be treated as a sync source rather than a frontend dependency.",
        "Standings support exists but needs league-by-league response validation.",
    ]

    def fetch_scoreboard(self, league: str) -> list[ProviderMatch]:
        remote_matches = self._fetch_remote_scoreboard(league)
        if remote_matches:
            return remote_matches

        fallback_matches = []
        for item in build_matches():
            fallback_matches.append(
                ProviderMatch(
                    provider="espn",
                    providerEventId=str(item["providerEventId"]),
                    competitionKey=str(item["competitionKey"]),
                    competitionName=str(item["competitionName"]),
                    homeTeam=str(item["homeTeam"]),
                    awayTeam=str(item["awayTeam"]),
                    homeScore=item["homeScore"],
                    awayScore=item["awayScore"],
                    time=str(item["time"]),
                    league=str(item["league"]),
                    status=str(item["status"]),
                    date=str(item["date"]),
                    rawJson={"source": "espn", "fallback": True, "league": league},
                    updatedAt=now_iso(),
                )
            )
        return fallback_matches

    def fetch_teams(self, league: str) -> list[ProviderTeam]:
        remote_teams = self._fetch_remote_teams(league)
        if remote_teams:
            return remote_teams

        teams = []
        for item in build_teams():
            if item["competitionKey"] == league:
                teams.append(
                    ProviderTeam(
                        provider="espn",
                        providerTeamId=str(item["providerTeamId"]),
                        competitionKey=str(item["competitionKey"]),
                        name=str(item["name"]),
                        shortName=item.get("shortName"),
                        slug=item.get("slug"),
                        logoUrl=item.get("logoUrl"),
                        badgeUrl=item.get("badgeUrl"),
                        country=item.get("country"),
                        metadataJson={"source": "espn", "fallback": True},
                    )
                )
        return teams

    def fetch_news(self, league: str) -> list[ProviderNewsItem]:
        remote_news = self._fetch_remote_news(league)
        if remote_news:
            return remote_news

        return [
            ProviderNewsItem(
                provider="espn",
                providerNewsId=f"espn-news-{article['id']}",
                competitionKey=league,
                title=str(article["title"]),
                summary=str(article["description"]),
                url=f"/articles/{article['id']}",
                imageUrl=str(article["image"]),
                publishedAt=str(article["date"]),
                rawJson={"source": "espn", "fallback": True, "league": league},
            )
            for article in ARTICLES[:3]
        ]

    def _fetch_remote_scoreboard(self, league: str) -> list[ProviderMatch]:
        params = urlencode(
            {
                "dates": datetime.utcnow().strftime("%Y%m%d"),
                "limit": 100,
                "lang": "en",
                "region": "us",
            }
        )
        url = f"{self.base_url}/{league}/scoreboard?{params}"
        payload = self._load_json(url)
        if payload is None:
            return []

        events = payload.get("events", [])
        matches: list[ProviderMatch] = []
        for event in events:
            competition = (event.get("competitions") or [{}])[0]
            competitors = competition.get("competitors") or []
            home = next((item for item in competitors if item.get("homeAway") == "home"), {})
            away = next((item for item in competitors if item.get("homeAway") == "away"), {})
            status_block = (competition.get("status") or {}).get("type") or {}
            event_date = event.get("date") or ""
            formatted_date = event_date[:10] if event_date else today_iso()
            formatted_time = event_date[11:16] if len(event_date) >= 16 else "TBD"
            league_name = ((payload.get("leagues") or [{}])[0].get("name")) or ESPN_LEAGUE_NAMES.get(league, league)

            matches.append(
                ProviderMatch(
                    provider="espn",
                    providerEventId=str(event.get("id") or ""),
                    competitionKey=league,
                    competitionName=league_name,
                    homeTeam=((home.get("team") or {}).get("displayName")) or "Home Team",
                    awayTeam=((away.get("team") or {}).get("displayName")) or "Away Team",
                    homeScore=parse_score(home.get("score")),
                    awayScore=parse_score(away.get("score")),
                    time=formatted_time,
                    league=league_name,
                    status=normalize_status(status_block.get("name") or status_block.get("description")),
                    date=formatted_date,
                    rawJson=event,
                    updatedAt=now_iso(),
                )
            )
        return matches

    def _fetch_remote_teams(self, league: str) -> list[ProviderTeam]:
        payload = self._load_json(f"{self.base_url}/{league}/teams")
        if payload is None:
            return []

        items = payload.get("sports", [])
        teams: list[ProviderTeam] = []
        for sport in items:
            for sub_league in sport.get("leagues", []):
                for item in sub_league.get("teams", []):
                    team = item.get("team") or {}
                    display_name = team.get("displayName")
                    team_id = team.get("id")
                    if not display_name or not team_id:
                        continue
                    teams.append(
                        ProviderTeam(
                            provider="espn",
                            providerTeamId=str(team_id),
                            competitionKey=league,
                            name=str(display_name),
                            shortName=team.get("shortDisplayName"),
                            slug=team.get("slug"),
                            logoUrl="/footballsers_logo/footballers_logo.png?v=20260321",
                            badgeUrl="/footballsers_logo/footballers_logo.png?v=20260321",
                            country=team.get("location"),
                            metadataJson=team,
                        )
                    )
        return teams

    def _fetch_remote_news(self, league: str) -> list[ProviderNewsItem]:
        payload = self._load_json(f"{self.base_url}/{league}/news")
        if payload is None:
            return []

        articles = payload.get("articles", [])
        news_items: list[ProviderNewsItem] = []
        for article in articles:
            article_id = article.get("id")
            headline = article.get("headline")
            if not article_id or not headline:
                continue
            news_items.append(
                ProviderNewsItem(
                    provider="espn",
                    providerNewsId=str(article_id),
                    competitionKey=league,
                    title=str(headline),
                    summary=article.get("description") or headline,
                    url=article.get("links", {}).get("web", {}).get("href"),
                    imageUrl=extract_news_image(article),
                    publishedAt=article.get("published"),
                    rawJson=article,
                )
            )
        return news_items

    def _load_json(self, url: str) -> dict | None:
        try:
            with urlopen(url, timeout=12) as response:
                return json.loads(response.read().decode("utf-8"))
        except (OSError, TimeoutError, URLError, json.JSONDecodeError):
            return None


def parse_score(value) -> int | None:
    if value in (None, ""):
        return None
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def normalize_status(value: str | None) -> str:
    if not value:
        return "SCHEDULED"
    normalized = value.upper()
    if "IN_PROGRESS" in normalized or "LIVE" in normalized or "STATUS_IN_PROGRESS" in normalized:
        return "LIVE"
    if "FINAL" in normalized or "POST" in normalized or "STATUS_FINAL" in normalized:
        return "FINISHED"
    if "POSTPONED" in normalized:
        return "POSTPONED"
    return "SCHEDULED"


def extract_news_image(article: dict) -> str | None:
    images = article.get("images") or []
    if images:
        return images[0].get("url")
    return None
