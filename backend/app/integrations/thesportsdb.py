from __future__ import annotations

import json
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import urlopen

from app.data import ARTICLES, build_teams, now_iso, today_iso
from app.integrations.base import ProviderMatch, ProviderNewsItem, ProviderTeam
from app.sync_config import ESPN_LEAGUE_NAMES


class TheSportsDBProvider:
    base_url = "https://www.thesportsdb.com/api/v1/json/123"
    name = "thesportsdb"
    role = "Secondary source for team metadata, logos, and media enrichment."
    notes = [
        "Best used to enrich teams and visual assets rather than replace core match syncs.",
        "Useful fallback when ESPN is missing media-friendly club metadata.",
        "Can later support fixtures and livescores if product needs shift.",
    ]

    def fetch_scoreboard(self, league: str) -> list[ProviderMatch]:
        remote_matches = self._fetch_enrichment_preview(league)
        if remote_matches:
            return remote_matches

        return [
            ProviderMatch(
                provider="thesportsdb",
                providerEventId=f"tsdb-{league}-001",
                competitionKey=league,
                competitionName="Team Media Catalog",
                homeTeam="Arsenal",
                awayTeam="Tottenham Hotspur",
                homeScore=None,
                awayScore=None,
                time="18:00",
                league="Premier League",
                status="SCHEDULED",
                date=today_iso(),
                rawJson={"source": "thesportsdb", "purpose": "enrichment", "league": league},
                updatedAt=now_iso(),
            )
        ]

    def fetch_teams(self, league: str) -> list[ProviderTeam]:
        remote_teams = self._fetch_remote_teams(league)
        if remote_teams:
            return remote_teams

        teams = []
        for item in build_teams():
            if item["competitionKey"] == league:
                teams.append(
                    ProviderTeam(
                        provider="thesportsdb",
                        providerTeamId=str(item["providerTeamId"]),
                        competitionKey=str(item["competitionKey"]),
                        name=str(item["name"]),
                        shortName=item.get("shortName"),
                        slug=item.get("slug"),
                        logoUrl=item.get("logoUrl"),
                        badgeUrl=item.get("badgeUrl"),
                        country=item.get("country"),
                        metadataJson={"source": "thesportsdb", "fallback": True},
                    )
                )
        return teams

    def fetch_news(self, league: str) -> list[ProviderNewsItem]:
        return [
            ProviderNewsItem(
                provider="thesportsdb",
                providerNewsId=f"tsdb-news-{index}",
                competitionKey=league,
                title=str(article["title"]),
                summary=str(article["description"]),
                url=f"/articles/{article['id']}",
                imageUrl=str(article["image"]),
                publishedAt=str(article["date"]),
                rawJson={"source": "thesportsdb", "fallback": True},
            )
            for index, article in enumerate(ARTICLES[:2], start=1)
        ]

    def _fetch_enrichment_preview(self, league: str) -> list[ProviderMatch]:
        query = urlencode({"l": ESPN_LEAGUE_NAMES.get(league, "Premier League")})
        url = f"{self.base_url}/search_all_teams.php?{query}"
        payload = self._load_json(url)
        if payload is None:
            return []

        teams = payload.get("teams") or []
        if len(teams) < 2:
            return []

        first, second = teams[0], teams[1]
        league_name = first.get("strLeague") or ESPN_LEAGUE_NAMES.get(league, league)
        return [
            ProviderMatch(
                provider="thesportsdb",
                providerEventId=f"tsdb-{league}-{first.get('idTeam', '001')}",
                competitionKey=league,
                competitionName=league_name,
                homeTeam=first.get("strTeam") or "Home Team",
                awayTeam=second.get("strTeam") or "Away Team",
                homeScore=None,
                awayScore=None,
                time="Asset sync",
                league=league_name,
                status="SCHEDULED",
                date=today_iso(),
                rawJson={"home": first, "away": second},
                updatedAt=now_iso(),
            )
        ]

    def _fetch_remote_teams(self, league: str) -> list[ProviderTeam]:
        query = urlencode({"l": ESPN_LEAGUE_NAMES.get(league, "Premier League")})
        payload = self._load_json(f"{self.base_url}/search_all_teams.php?{query}")
        if payload is None:
            return []

        teams: list[ProviderTeam] = []
        for item in payload.get("teams") or []:
            team_id = item.get("idTeam")
            name = item.get("strTeam")
            if not team_id or not name:
                continue
            teams.append(
                ProviderTeam(
                    provider="thesportsdb",
                    providerTeamId=str(team_id),
                    competitionKey=league,
                    name=str(name),
                    shortName=item.get("strTeamShort"),
                    slug=slugify(name),
                    logoUrl="/footballsers_logo/footballers_logo.png?v=20260321",
                    badgeUrl="/footballsers_logo/footballers_logo.png?v=20260321",
                    country=item.get("strCountry"),
                    metadataJson=item,
                )
            )
        return teams

    def _load_json(self, url: str) -> dict | None:
        try:
            with urlopen(url, timeout=12) as response:
                return json.loads(response.read().decode("utf-8"))
        except (OSError, TimeoutError, URLError, json.JSONDecodeError):
            return None


def slugify(name: str) -> str:
    return name.lower().replace(" ", "-")
