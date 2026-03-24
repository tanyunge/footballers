from __future__ import annotations

from dataclasses import dataclass
from typing import Protocol


@dataclass(slots=True)
class ProviderMatch:
    provider: str
    providerEventId: str
    competitionKey: str
    competitionName: str
    homeTeam: str
    awayTeam: str
    homeScore: int | None
    awayScore: int | None
    time: str
    league: str
    status: str
    date: str
    timestamp: int | None = None
    rawJson: dict | None = None
    updatedAt: str | None = None


@dataclass(slots=True)
class ProviderTeam:
    provider: str
    providerTeamId: str
    competitionKey: str
    name: str
    shortName: str | None = None
    slug: str | None = None
    logoUrl: str | None = None
    badgeUrl: str | None = None
    country: str | None = None
    metadataJson: dict | None = None


@dataclass(slots=True)
class ProviderNewsItem:
    provider: str
    providerNewsId: str
    competitionKey: str
    title: str
    summary: str
    url: str | None = None
    imageUrl: str | None = None
    publishedAt: str | None = None
    rawJson: dict | None = None


class MatchProvider(Protocol):
    name: str
    role: str
    notes: list[str]

    def fetch_scoreboard(self, league: str) -> list[ProviderMatch]: ...
    def fetch_teams(self, league: str) -> list[ProviderTeam]: ...
    def fetch_news(self, league: str) -> list[ProviderNewsItem]: ...
