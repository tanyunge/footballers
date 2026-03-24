from __future__ import annotations

from typing import Literal

from pydantic import BaseModel


MatchStatus = Literal["SCHEDULED", "LIVE", "FINISHED", "POSTPONED"]
ProviderName = Literal["espn", "thesportsdb", "seed"]
SyncStatus = Literal["started", "completed", "failed", "preview"]


class Article(BaseModel):
    id: int
    title: str
    description: str
    content: str
    date: str
    image: str
    category: str | None = None
    tags: list[str] = []
    readingTime: str | None = None
    featured: bool = False


class Match(BaseModel):
    id: int
    homeTeam: str
    awayTeam: str
    homeScore: int | None = None
    awayScore: int | None = None
    time: str
    league: str
    status: MatchStatus
    date: str
    timestamp: int | None = None
    provider: str | None = None
    providerEventId: str | None = None
    competitionKey: str | None = None
    competitionName: str | None = None
    updatedAt: str | None = None


class Competition(BaseModel):
    provider: ProviderName | str
    providerKey: str
    name: str
    sport: str
    country: str | None = None
    isActive: bool


class Team(BaseModel):
    id: int
    provider: ProviderName | str
    providerTeamId: str
    competitionKey: str | None = None
    name: str
    shortName: str | None = None
    slug: str | None = None
    logoUrl: str | None = None
    badgeUrl: str | None = None
    country: str | None = None
    metadataJson: dict | None = None


class NewsItem(BaseModel):
    id: int
    provider: ProviderName | str
    providerNewsId: str
    competitionKey: str | None = None
    title: str
    summary: str
    url: str | None = None
    imageUrl: str | None = None
    publishedAt: str | None = None
    rawJson: dict | None = None


class ProviderSummary(BaseModel):
    name: ProviderName
    role: str
    enabled: bool
    notes: list[str]


class SyncJob(BaseModel):
    id: int
    provider: ProviderName | str
    jobName: str
    status: SyncStatus
    message: str | None = None
    recordsProcessed: int = 0
    startedAt: str
    finishedAt: str | None = None


class SyncRequest(BaseModel):
    league: str
    dryRun: bool = False


class SyncResponse(BaseModel):
    provider: ProviderName | str
    league: str
    dryRun: bool
    recordsProcessed: int
    syncJob: SyncJob
