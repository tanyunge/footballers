from __future__ import annotations

from dataclasses import asdict

from app import repository
from app.integrations import ESPNProvider, TheSportsDBProvider
from app.sync_config import DEFAULT_SYNC_TARGETS


PROVIDERS = {
    "espn": ESPNProvider(),
    "thesportsdb": TheSportsDBProvider(),
}


def list_provider_summaries() -> list[dict]:
    return [
        {
            "name": provider.name,
            "role": provider.role,
            "enabled": True,
            "notes": provider.notes,
        }
        for provider in PROVIDERS.values()
    ]


def run_sync_job(provider_name: str, league: str, dry_run: bool = False) -> dict:
    provider = PROVIDERS.get(provider_name)
    if provider is None:
        raise ValueError(f"unknown provider: {provider_name}")

    job = repository.create_sync_job(
        provider=provider_name,
        job_name=f"sync:{provider_name}:{league}",
        status="preview" if dry_run else "started",
        message=f"Preparing {provider_name} sync for {league}",
    )

    matches = [asdict(item) for item in provider.fetch_scoreboard(league)]
    teams = [asdict(item) for item in provider.fetch_teams(league)]
    news_items = [asdict(item) for item in provider.fetch_news(league)]
    total_records = len(matches) + len(teams) + len(news_items)

    if dry_run:
        sync_job = repository.finalize_sync_job(
            job["id"],
            status="preview",
            records_processed=total_records,
            message=f"Previewed {total_records} normalized records for {league}",
        )
        return {
            "provider": provider_name,
            "league": league,
            "dryRun": True,
            "recordsProcessed": total_records,
            "syncJob": sync_job,
        }

    processed = 0
    processed += repository.upsert_matches(matches)
    processed += repository.upsert_teams(teams)
    processed += repository.upsert_news_items(news_items)
    sync_job = repository.finalize_sync_job(
        job["id"],
        status="completed",
        records_processed=processed,
        message=f"Synchronized {processed} records for {league}",
    )
    return {
        "provider": provider_name,
        "league": league,
        "dryRun": False,
        "recordsProcessed": processed,
        "syncJob": sync_job,
    }


def run_sync_plan(dry_run: bool = False) -> list[dict]:
    results = []
    for target in DEFAULT_SYNC_TARGETS:
        results.append(
            run_sync_job(target["provider"], target["league"], dry_run=dry_run)
        )
    return results
