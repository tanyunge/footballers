from __future__ import annotations

from fastapi import APIRouter, HTTPException

from app import repository
from app.schemas import (
    Article,
    Competition,
    Match,
    NewsItem,
    ProviderSummary,
    SyncJob,
    SyncRequest,
    SyncResponse,
    Team,
)
from app.services.sync_service import list_provider_summaries, run_sync_job

router = APIRouter(prefix="/api/v1", tags=["content"])


@router.get("/health")
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/articles", response_model=list[Article])
def list_articles() -> list[Article]:
    return [Article(**article) for article in repository.list_articles()]


@router.get("/articles/{article_id}", response_model=Article)
def get_article(article_id: int) -> Article:
    article = repository.get_article(article_id)
    if article:
        return Article(**article)
    raise HTTPException(status_code=404, detail="Article not found")


@router.get("/matches/today", response_model=list[Match])
def list_today_matches() -> list[Match]:
    return [Match(**match) for match in repository.list_today_matches()]


@router.get("/competitions", response_model=list[Competition])
def list_competitions() -> list[Competition]:
    return [Competition(**competition) for competition in repository.list_competitions()]


@router.get("/teams", response_model=list[Team])
def list_teams(competition_key: str | None = None) -> list[Team]:
    return [Team(**team) for team in repository.list_teams(competition_key)]


@router.get("/news", response_model=list[NewsItem])
def list_news(competition_key: str | None = None) -> list[NewsItem]:
    return [NewsItem(**item) for item in repository.list_news_items(competition_key)]


@router.get("/providers", response_model=list[ProviderSummary])
def list_providers() -> list[ProviderSummary]:
    return [ProviderSummary(**provider) for provider in list_provider_summaries()]


@router.get("/sync-jobs", response_model=list[SyncJob])
def list_sync_jobs() -> list[SyncJob]:
    return [SyncJob(**job) for job in repository.list_sync_jobs()]


@router.post("/admin/sync/{provider}", response_model=SyncResponse)
def trigger_sync(provider: str, payload: SyncRequest) -> SyncResponse:
    try:
        result = run_sync_job(provider, payload.league, dry_run=payload.dryRun)
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error)) from error
    return SyncResponse(**result)
