from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from app.repository import initialize_database
from app.services.sync_service import run_sync_job, run_sync_plan


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Synchronize football data from configured providers into SQLite."
    )
    parser.add_argument("--provider", choices=["espn", "thesportsdb"])
    parser.add_argument("--league", help="League key such as eng.1, fifa.world, or uefa.champions")
    parser.add_argument("--all", action="store_true", help="Run the default sync plan")
    parser.add_argument("--dry-run", action="store_true", help="Fetch and normalize without saving")
    args = parser.parse_args()

    initialize_database()

    if args.all:
        result = run_sync_plan(dry_run=args.dry_run)
    else:
        if not args.provider or not args.league:
            parser.error("--provider and --league are required unless --all is used")
        result = run_sync_job(args.provider, args.league, dry_run=args.dry_run)

    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
