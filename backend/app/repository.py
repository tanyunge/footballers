from __future__ import annotations

import json
from collections.abc import Sequence
from datetime import datetime, timezone
from typing import Any

from app.data import ARTICLES, build_matches, build_news_items, build_teams
from app.database import get_connection


ARTICLE_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    content TEXT NOT NULL,
    date TEXT NOT NULL,
    image TEXT NOT NULL,
    category TEXT,
    tags TEXT,
    reading_time TEXT,
    featured INTEGER NOT NULL DEFAULT 0
)
"""


MATCH_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY,
    provider TEXT NOT NULL DEFAULT 'seed',
    provider_event_id TEXT,
    competition_key TEXT,
    competition_name TEXT,
    home_team TEXT NOT NULL,
    away_team TEXT NOT NULL,
    home_score INTEGER,
    away_score INTEGER,
    time TEXT NOT NULL,
    league TEXT NOT NULL,
    status TEXT NOT NULL,
    date TEXT NOT NULL,
    timestamp INTEGER,
    raw_json TEXT,
    updated_at TEXT
)
"""


COMPETITION_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS competitions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    provider TEXT NOT NULL,
    provider_key TEXT NOT NULL,
    name TEXT NOT NULL,
    sport TEXT NOT NULL DEFAULT 'soccer',
    country TEXT,
    is_active INTEGER NOT NULL DEFAULT 1,
    UNIQUE(provider, provider_key)
)
"""


TEAM_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS teams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    provider TEXT NOT NULL,
    provider_team_id TEXT NOT NULL,
    competition_key TEXT,
    name TEXT NOT NULL,
    short_name TEXT,
    slug TEXT,
    logo_url TEXT,
    badge_url TEXT,
    country TEXT,
    metadata_json TEXT,
    UNIQUE(provider, provider_team_id)
)
"""


NEWS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS news_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    provider TEXT NOT NULL,
    provider_news_id TEXT NOT NULL,
    competition_key TEXT,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    url TEXT,
    image_url TEXT,
    published_at TEXT,
    raw_json TEXT,
    UNIQUE(provider, provider_news_id)
)
"""


SYNC_JOBS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS sync_jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    provider TEXT NOT NULL,
    job_name TEXT NOT NULL,
    status TEXT NOT NULL,
    message TEXT,
    records_processed INTEGER NOT NULL DEFAULT 0,
    started_at TEXT NOT NULL,
    finished_at TEXT
)
"""


def initialize_database() -> None:
    with get_connection() as connection:
        connection.execute(ARTICLE_TABLE_SQL)
        connection.execute(MATCH_TABLE_SQL)
        connection.execute(COMPETITION_TABLE_SQL)
        connection.execute(TEAM_TABLE_SQL)
        connection.execute(NEWS_TABLE_SQL)
        connection.execute(SYNC_JOBS_TABLE_SQL)

        ensure_column(connection, "articles", "category", "TEXT")
        ensure_column(connection, "articles", "tags", "TEXT")
        ensure_column(connection, "articles", "reading_time", "TEXT")
        ensure_column(connection, "articles", "featured", "INTEGER NOT NULL DEFAULT 0")

        ensure_column(connection, "matches", "provider", "TEXT NOT NULL DEFAULT 'seed'")
        ensure_column(connection, "matches", "provider_event_id", "TEXT")
        ensure_column(connection, "matches", "competition_key", "TEXT")
        ensure_column(connection, "matches", "competition_name", "TEXT")
        ensure_column(connection, "matches", "raw_json", "TEXT")
        ensure_column(connection, "matches", "updated_at", "TEXT")

        seed_articles(connection)
        seed_matches(connection)
        seed_competitions(connection)
        seed_teams(connection)
        seed_news(connection)
        connection.commit()


def ensure_column(connection, table_name: str, column_name: str, definition: str) -> None:
    columns = {
        row["name"]
        for row in connection.execute(f"PRAGMA table_info({table_name})").fetchall()
    }
    if column_name not in columns:
        connection.execute(f"ALTER TABLE {table_name} ADD COLUMN {column_name} {definition}")


def seed_articles(connection) -> None:
    upsert_articles(ARTICLES, connection=connection)


def seed_matches(connection) -> None:
    existing_count = connection.execute("SELECT COUNT(*) FROM matches").fetchone()[0]
    if existing_count:
        return
    upsert_matches(build_matches(), connection=connection)


def seed_competitions(connection) -> None:
    seed_rows = [
        {
            "provider": "espn",
            "provider_key": "fifa.world",
            "name": "FIFA World Cup",
            "country": "Global",
        },
        {
            "provider": "espn",
            "provider_key": "eng.1",
            "name": "Premier League",
            "country": "England",
        },
        {
            "provider": "espn",
            "provider_key": "uefa.champions",
            "name": "UEFA Champions League",
            "country": "Europe",
        },
        {
            "provider": "thesportsdb",
            "provider_key": "asset-catalog",
            "name": "Team Media Catalog",
            "country": "Global",
        },
    ]

    connection.executemany(
        """
        INSERT OR IGNORE INTO competitions (provider, provider_key, name, country)
        VALUES (:provider, :provider_key, :name, :country)
        """,
        seed_rows,
    )


def seed_teams(connection) -> None:
    existing_count = connection.execute("SELECT COUNT(*) FROM teams").fetchone()[0]
    if existing_count:
        return
    upsert_teams(build_teams(), connection=connection)


def seed_news(connection) -> None:
    upsert_news_items(build_news_items(), connection=connection)


def list_articles() -> list[dict[str, Any]]:
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT id, title, description, content, date, image, category, tags, reading_time, featured
            FROM articles
            ORDER BY date DESC, id DESC
            """
        ).fetchall()
    return [normalize_article_row(row) for row in rows]


def get_article(article_id: int) -> dict[str, Any] | None:
    with get_connection() as connection:
        row = connection.execute(
            """
            SELECT id, title, description, content, date, image, category, tags, reading_time, featured
            FROM articles
            WHERE id = ?
            """,
            (article_id,),
        ).fetchone()
    return normalize_article_row(row) if row else None


def list_today_matches() -> list[dict[str, Any]]:
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT
                id,
                provider,
                provider_event_id AS providerEventId,
                competition_key AS competitionKey,
                competition_name AS competitionName,
                home_team AS homeTeam,
                away_team AS awayTeam,
                home_score AS homeScore,
                away_score AS awayScore,
                time,
                league,
                status,
                date,
                timestamp,
                updated_at AS updatedAt
            FROM matches
            ORDER BY date ASC, time ASC, id ASC
            """
        ).fetchall()
    return [dict(row) for row in rows]


def list_competitions() -> list[dict[str, Any]]:
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT provider, provider_key AS providerKey, name, sport, country, is_active AS isActive
            FROM competitions
            ORDER BY provider, name
            """
        ).fetchall()
    return [normalize_competition_row(row) for row in rows]


def list_teams(competition_key: str | None = None) -> list[dict[str, Any]]:
    query = """
        SELECT
            id,
            provider,
            provider_team_id AS providerTeamId,
            competition_key AS competitionKey,
            name,
            short_name AS shortName,
            slug,
            logo_url AS logoUrl,
            badge_url AS badgeUrl,
            country,
            metadata_json AS metadataJson
        FROM teams
    """
    params: tuple[Any, ...] = ()
    if competition_key:
        query += " WHERE competition_key = ?"
        params = (competition_key,)
    query += " ORDER BY name ASC"

    with get_connection() as connection:
        rows = connection.execute(query, params).fetchall()
    return [normalize_team_row(row) for row in rows]


def list_news_items(competition_key: str | None = None) -> list[dict[str, Any]]:
    query = """
        SELECT
            id,
            provider,
            provider_news_id AS providerNewsId,
            competition_key AS competitionKey,
            title,
            summary,
            url,
            image_url AS imageUrl,
            published_at AS publishedAt,
            raw_json AS rawJson
        FROM news_items
    """
    params: tuple[Any, ...] = ()
    if competition_key:
        query += " WHERE competition_key = ?"
        params = (competition_key,)
    query += " ORDER BY published_at DESC, id DESC"

    with get_connection() as connection:
        rows = connection.execute(query, params).fetchall()
    return [normalize_news_row(row) for row in rows]


def list_sync_jobs(limit: int = 20) -> list[dict[str, Any]]:
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT
                id,
                provider,
                job_name AS jobName,
                status,
                message,
                records_processed AS recordsProcessed,
                started_at AS startedAt,
                finished_at AS finishedAt
            FROM sync_jobs
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    return [dict(row) for row in rows]


def create_sync_job(provider: str, job_name: str, status: str, message: str | None = None) -> dict[str, Any]:
    started_at = now_iso()
    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO sync_jobs (provider, job_name, status, message, started_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (provider, job_name, status, message, started_at),
        )
        connection.commit()
        job_id = cursor.lastrowid
    return get_sync_job(job_id)


def finalize_sync_job(
    job_id: int,
    *,
    status: str,
    records_processed: int,
    message: str | None = None,
) -> dict[str, Any]:
    finished_at = now_iso()
    with get_connection() as connection:
        connection.execute(
            """
            UPDATE sync_jobs
            SET status = ?, records_processed = ?, message = ?, finished_at = ?
            WHERE id = ?
            """,
            (status, records_processed, message, finished_at, job_id),
        )
        connection.commit()
    return get_sync_job(job_id)


def get_sync_job(job_id: int) -> dict[str, Any]:
    with get_connection() as connection:
        row = connection.execute(
            """
            SELECT
                id,
                provider,
                job_name AS jobName,
                status,
                message,
                records_processed AS recordsProcessed,
                started_at AS startedAt,
                finished_at AS finishedAt
            FROM sync_jobs
            WHERE id = ?
            """,
            (job_id,),
        ).fetchone()
    if row is None:
        raise ValueError(f"sync job {job_id} not found")
    return dict(row)


def upsert_matches(matches: Sequence[dict[str, Any]], *, connection=None) -> int:
    owns_connection = connection is None
    conn = connection or get_connection()
    try:
        normalized_rows = []
        for index, match in enumerate(matches, start=1):
            normalized_rows.append(
                {
                    "id": match.get("id") or stable_hash_id("match", match.get("provider", "seed"), match.get("providerEventId", index)),
                    "provider": match.get("provider", "seed"),
                    "providerEventId": match.get("providerEventId"),
                    "competitionKey": match.get("competitionKey"),
                    "competitionName": match.get("competitionName") or match.get("league"),
                    "homeTeam": match["homeTeam"],
                    "awayTeam": match["awayTeam"],
                    "homeScore": match.get("homeScore"),
                    "awayScore": match.get("awayScore"),
                    "time": match["time"],
                    "league": match["league"],
                    "status": match["status"],
                    "date": match["date"],
                    "timestamp": match.get("timestamp"),
                    "rawJson": json.dumps(match.get("rawJson")) if match.get("rawJson") is not None else None,
                    "updatedAt": match.get("updatedAt") or now_iso(),
                }
            )

        conn.executemany(
            """
            INSERT INTO matches (
                id, provider, provider_event_id, competition_key, competition_name,
                home_team, away_team, home_score, away_score, time, league, status, date,
                timestamp, raw_json, updated_at
            )
            VALUES (
                :id, :provider, :providerEventId, :competitionKey, :competitionName,
                :homeTeam, :awayTeam, :homeScore, :awayScore, :time, :league, :status, :date,
                :timestamp, :rawJson, :updatedAt
            )
            ON CONFLICT(id) DO UPDATE SET
                provider = excluded.provider,
                provider_event_id = excluded.provider_event_id,
                competition_key = excluded.competition_key,
                competition_name = excluded.competition_name,
                home_team = excluded.home_team,
                away_team = excluded.away_team,
                home_score = excluded.home_score,
                away_score = excluded.away_score,
                time = excluded.time,
                league = excluded.league,
                status = excluded.status,
                date = excluded.date,
                timestamp = excluded.timestamp,
                raw_json = excluded.raw_json,
                updated_at = excluded.updated_at
            """,
            normalized_rows,
        )
        if owns_connection:
            conn.commit()
        return len(normalized_rows)
    finally:
        if owns_connection:
            conn.close()


def upsert_articles(articles: Sequence[dict[str, Any]], *, connection=None) -> int:
    owns_connection = connection is None
    conn = connection or get_connection()
    try:
        conn.executemany(
            """
            INSERT INTO articles (
                id, title, description, content, date, image, category, tags, reading_time, featured
            )
            VALUES (
                :id, :title, :description, :content, :date, :image, :category, :tags, :readingTime, :featured
            )
            ON CONFLICT(id) DO UPDATE SET
                title = excluded.title,
                description = excluded.description,
                content = excluded.content,
                date = excluded.date,
                image = excluded.image,
                category = excluded.category,
                tags = excluded.tags,
                reading_time = excluded.reading_time,
                featured = excluded.featured
            """,
            [
                {
                    **article,
                    "tags": json.dumps(article.get("tags", [])),
                    "readingTime": article.get("readingTime"),
                    "featured": int(bool(article.get("featured", 0))),
                }
                for article in articles
            ],
        )
        if owns_connection:
            conn.commit()
        return len(articles)
    finally:
        if owns_connection:
            conn.close()


def upsert_teams(teams: Sequence[dict[str, Any]], *, connection=None) -> int:
    owns_connection = connection is None
    conn = connection or get_connection()
    try:
        conn.executemany(
            """
            INSERT INTO teams (
                provider, provider_team_id, competition_key, name, short_name, slug,
                logo_url, badge_url, country, metadata_json
            )
            VALUES (
                :provider, :providerTeamId, :competitionKey, :name, :shortName, :slug,
                :logoUrl, :badgeUrl, :country, :metadataJson
            )
            ON CONFLICT(provider, provider_team_id) DO UPDATE SET
                competition_key = excluded.competition_key,
                name = excluded.name,
                short_name = excluded.short_name,
                slug = excluded.slug,
                logo_url = excluded.logo_url,
                badge_url = excluded.badge_url,
                country = excluded.country,
                metadata_json = excluded.metadata_json
            """,
            [
                {
                    **team,
                    "metadataJson": json.dumps(team.get("metadataJson")) if team.get("metadataJson") is not None else None,
                }
                for team in teams
            ],
        )
        if owns_connection:
            conn.commit()
        return len(teams)
    finally:
        if owns_connection:
            conn.close()


def upsert_news_items(news_items: Sequence[dict[str, Any]], *, connection=None) -> int:
    owns_connection = connection is None
    conn = connection or get_connection()
    try:
        conn.executemany(
            """
            INSERT INTO news_items (
                provider, provider_news_id, competition_key, title, summary, url, image_url, published_at, raw_json
            )
            VALUES (
                :provider, :providerNewsId, :competitionKey, :title, :summary, :url, :imageUrl, :publishedAt, :rawJson
            )
            ON CONFLICT(provider, provider_news_id) DO UPDATE SET
                competition_key = excluded.competition_key,
                title = excluded.title,
                summary = excluded.summary,
                url = excluded.url,
                image_url = excluded.image_url,
                published_at = excluded.published_at,
                raw_json = excluded.raw_json
            """,
            [
                {
                    **item,
                    "rawJson": json.dumps(item.get("rawJson")) if item.get("rawJson") is not None else None,
                }
                for item in news_items
            ],
        )
        if owns_connection:
            conn.commit()
        return len(news_items)
    finally:
        if owns_connection:
            conn.close()


def normalize_article_row(row) -> dict[str, Any]:
    article = dict(row)
    article["tags"] = json.loads(article["tags"]) if article.get("tags") else []
    article["readingTime"] = article.pop("reading_time", None)
    article["featured"] = bool(article.get("featured", 0))
    return article


def normalize_competition_row(row) -> dict[str, Any]:
    competition = dict(row)
    competition["isActive"] = bool(competition.get("isActive", 0))
    return competition


def normalize_team_row(row) -> dict[str, Any]:
    team = dict(row)
    team["metadataJson"] = json.loads(team["metadataJson"]) if team.get("metadataJson") else None
    return team


def normalize_news_row(row) -> dict[str, Any]:
    news = dict(row)
    news["rawJson"] = json.loads(news["rawJson"]) if news.get("rawJson") else None
    return news


def stable_hash_id(prefix: str, provider: Any, external_id: Any) -> int:
    return abs(hash(f"{prefix}:{provider}:{external_id}")) % 900_000_000 + 100_000_000


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()
