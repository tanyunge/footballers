from __future__ import annotations

from datetime import date, datetime, timezone


def today_iso() -> str:
    return date.today().isoformat()


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


ARTICLES = [
    {
        "id": 8,
        "title": "Ben White and the Complexity of Modern International Football",
        "description": "Ben White's England absence reflects how international football is being reshaped by player autonomy, environment, and modern priorities.",
        "content": "In modern football, a player's career is no longer defined solely by performance on the pitch. Personal decisions, team environments, and external expectations now play an equally important role.\n\nThe situation surrounding Ben White highlights this shift. Despite being a regular starter for Arsenal and performing consistently at a high level, his absence from the England national team continues to attract attention.\n\nAt first glance, this may seem unusual. Players competing at the top of the Premier League are typically strong candidates for international selection. However, White's case reflects a more nuanced reality. His decision to step away from international duty appears to be influenced by factors beyond form or ability.\n\nThis raises a broader question about the modern role of international football. For decades, representing one's country was seen as the pinnacle of a player's career. Today, that perspective is evolving. Increasing fixture demands, personal priorities, and the importance of club commitments are reshaping how players approach international involvement.\n\nAt the same time, national teams operate within their own dynamics. Squad culture, coaching relationships, and expectations all influence whether a player feels aligned with the environment. Selection is no longer just about talent, but also about fit.\n\nWhite's situation also highlights the growing visibility of player autonomy. Decisions that were once private are now discussed openly, often becoming part of a wider public narrative. This creates additional pressure, as players must balance personal choices with external perception.\n\nUltimately, this is not just a story about one player. It reflects a broader transition in football, where individual agency is becoming more prominent.\n\nAs the game continues to evolve, the question may no longer be whether players are selected-but whether they choose to be part of the system at all.",
        "date": "2026-03-23",
        "image": "/covers/iloveimg-resized/footballers-news-008-cover-new.jpg",
        "category": "International",
        "tags": ["Ben White", "England", "International Football", "Arsenal", "Player Autonomy"],
        "readingTime": "3 min read",
        "featured": 1,
    },
    {
        "id": 7,
        "title": "What Nico O'Reilly's Breakthrough Says About Momentum",
        "description": "Momentum is everything - in sports and in business.",
        "content": "Momentum is everything - in sports and in business.\n\nManchester City's 2-0 win over Arsenal in the Carabao Cup final wasn't just about lifting a trophy. It may have just reignited an entire title race.\n\n21-year-old Nico O'Reilly - scoring twice at Wembley - summed it up perfectly: \"We smell blood.\"\n\nHere's the bigger picture:\n\nCity are still 9 points behind Arsenal, but with a game in hand. A direct head-to-head is coming soon. And now, they've just beaten the league leaders on the biggest stage.\n\nThis wasn't just a win - it was a psychological shift.\n\nWhat I find interesting is how elite teams think.\n\nThey don't wait for perfect conditions. They use one moment to change the narrative.\n\nEven after a Champions League exit and a season where Arsenal looked dominant, City are still thinking: this is winnable.\n\nThat mindset is what separates good teams from serial winners.\n\nBecause in reality, momentum is often more powerful than the standings.\n\nThe question is not \"who's leading now?\" It's \"who believes they can still win?\"",
        "date": "2026-03-23",
        "image": "/covers/iloveimg-resized/footballers-news-007-cover-new.png",
        "category": "Leadership",
        "tags": ["Leadership", "Mindset", "Momentum", "Premier League", "Manchester City", "Sports Business"],
        "readingTime": "2 min read",
        "featured": 0,
    },
    {
        "id": 1,
        "title": "Premier League Title Race Intensifies as the Run-In Tightens",
        "description": "The margin for error is shrinking, and every fixture now carries title-race consequences for the leading contenders.",
        "content": "The Premier League title race has shifted into the phase where mood, fixture pressure, and squad depth matter almost as much as tactical quality. A dropped result now changes the emotional tone of the entire week. The most compelling part of the run-in is not only who leads the table, but which side looks calmest under pressure. That is where title races are often decided.",
        "date": "2026-03-20",
        "image": "/covers/iloveimg-resized/footballers-news-001-cover-new.jpg",
        "category": "Analysis",
        "tags": ["Premier League", "Title Race", "Club Football"],
        "readingTime": "5 min read",
        "featured": 0,
    },
    {
        "id": 2,
        "title": "Champions League Draw Creates a Clear Narrative Spine for Spring",
        "description": "The quarter-final bracket is compelling because it offers familiar heavyweights, contrasting styles, and very little room to hide.",
        "content": "The best knockout draws do more than create big names on paper. They create a sense of narrative momentum. A strong Champions League bracket lets supporters imagine tactical adjustments, individual duels, and the emotional shape of the final weeks before the first ball is even kicked. That is what makes the quarter-final stage so addictive when the right clubs remain alive.",
        "date": "2026-03-19",
        "image": "/covers/iloveimg-resized/footballers-news-002-cover-wide.jpg",
        "category": "Features",
        "tags": ["Champions League", "Knockout Football", "Europe"],
        "readingTime": "4 min read",
        "featured": 0,
    },
    {
        "id": 3,
        "title": "International Windows Reveal More Than Form Ahead of Major Tournaments",
        "description": "Beyond results, international breaks show which teams are settling into an identity and which are still searching for one.",
        "content": "International football rarely offers the same preparation time as club football, which makes clarity even more valuable. The most encouraging national-team performances are often the ones that feel repeatable. Shape, transitions, set-piece confidence, and role definition matter more than isolated moments of flair when a tournament is approaching.",
        "date": "2026-03-18",
        "image": "/covers/iloveimg-resized/footballers-news-003-cover-new.jpg",
        "category": "World Cup",
        "tags": ["National Teams", "World Cup 2026", "International Football"],
        "readingTime": "4 min read",
        "featured": 0,
    },
    {
        "id": 4,
        "title": "Why Matches Feel Faster Than Before",
        "description": "Matches today feel quicker, but not only because of speed.",
        "content": "Matches today feel quicker, but not only because of speed.\n\nTransitions are shorter. Decisions happen earlier. Teams move between phases with less hesitation.\n\nEven when the tempo slows, the structure remains active. Players reposition constantly, closing and opening space.\n\nThis creates a sense of urgency. Possession is no longer a pause, but part of a continuous flow.\n\nThe game has not simply accelerated. It has become more immediate.",
        "date": "2026-03-17",
        "image": "/covers/iloveimg-resized/footballers-news-004-cover-new.jpg",
        "category": "Analysis",
        "tags": ["Tactics", "Coaching", "Match Control"],
        "readingTime": "1 min read",
        "featured": 0,
    },
    {
        "id": 5,
        "title": "What Transfer Strategy Says About Clubs",
        "description": "Transfers reveal more than ambition.",
        "content": "Transfers reveal more than ambition.\n\nA club's recruitment reflects how it sees itself. Some build for continuity, others chase short-term impact.\n\nProfiles matter more than names. Age, role, and adaptability define how a squad evolves.\n\nThis does not guarantee success, but it shapes direction.\n\nTransfers are not just arrivals. They are statements of intent.",
        "date": "2026-03-16",
        "image": "/covers/iloveimg-resized/footballers-news-005.jpg.jpg",
        "category": "International",
        "tags": ["National Teams", "Tournament Build-Up", "International Football"],
        "readingTime": "1 min read",
        "featured": 0,
    },
    {
        "id": 6,
        "title": "How Teams Change Over a Season",
        "description": "Form is rarely linear.",
        "content": "Form is rarely linear.\n\nTeams evolve gradually, then suddenly. Small adjustments accumulate until they shift identity.\n\nInjuries, tactics, and confidence all play a role. What begins as a stable system can become something else entirely.\n\nThese changes are often subtle until they are not.\n\nA season is not a straight line. It is a series of quiet transformations.",
        "date": "2026-03-15",
        "image": "/covers/iloveimg-resized/footballers-news-006.jpg.jpg",
        "category": "Features",
        "tags": ["Serie A", "League Identity", "Tactical Variety"],
        "readingTime": "1 min read",
        "featured": 0,
    },
]


def build_news_items() -> list[dict[str, object]]:
    items = []
    for article in ARTICLES:
        items.append(
            {
                "provider": "seed",
                "providerNewsId": f"seed-news-{article['id']}",
                "competitionKey": "editorial",
                "title": article["title"],
                "summary": article["description"],
                "url": f"/articles/{article['id']}",
                "imageUrl": article["image"],
                "publishedAt": article["date"],
                "rawJson": article,
            }
        )
    return items


def build_teams() -> list[dict[str, object]]:
    return [
        {
            "provider": "seed",
            "providerTeamId": "arsenal",
            "competitionKey": "eng.1",
            "name": "Arsenal",
            "shortName": "ARS",
            "slug": "arsenal",
            "logoUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "badgeUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "country": "England",
            "metadataJson": {"source": "seed"},
        },
        {
            "provider": "seed",
            "providerTeamId": "chelsea",
            "competitionKey": "eng.1",
            "name": "Chelsea",
            "shortName": "CHE",
            "slug": "chelsea",
            "logoUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "badgeUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "country": "England",
            "metadataJson": {"source": "seed"},
        },
        {
            "provider": "seed",
            "providerTeamId": "argentina",
            "competitionKey": "fifa.world",
            "name": "Argentina",
            "shortName": "ARG",
            "slug": "argentina",
            "logoUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "badgeUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "country": "Argentina",
            "metadataJson": {"source": "seed"},
        },
        {
            "provider": "seed",
            "providerTeamId": "france",
            "competitionKey": "fifa.world",
            "name": "France",
            "shortName": "FRA",
            "slug": "france",
            "logoUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "badgeUrl": "/footballsers_logo/footballers_logo.png?v=20260321",
            "country": "France",
            "metadataJson": {"source": "seed"},
        },
    ]


def build_matches() -> list[dict[str, object]]:
    today = today_iso()
    updated_at = now_iso()
    return [
        {
            "id": 1,
            "provider": "seed",
            "providerEventId": "seed-match-1",
            "competitionKey": "eng.1",
            "competitionName": "Premier League",
            "homeTeam": "Manchester City",
            "awayTeam": "Liverpool",
            "homeScore": 2,
            "awayScore": 1,
            "time": "15:00",
            "league": "Premier League",
            "status": "FINISHED",
            "date": today,
            "timestamp": None,
            "rawJson": None,
            "updatedAt": updated_at,
        },
        {
            "id": 2,
            "provider": "seed",
            "providerEventId": "seed-match-2",
            "competitionKey": "eng.1",
            "competitionName": "Premier League",
            "homeTeam": "Arsenal",
            "awayTeam": "Chelsea",
            "homeScore": 1,
            "awayScore": 1,
            "time": "18:30",
            "league": "Premier League",
            "status": "LIVE",
            "date": today,
            "timestamp": None,
            "rawJson": None,
            "updatedAt": updated_at,
        },
        {
            "id": 3,
            "provider": "seed",
            "providerEventId": "seed-match-3",
            "competitionKey": "fifa.world",
            "competitionName": "FIFA World Cup",
            "homeTeam": "Argentina",
            "awayTeam": "France",
            "homeScore": None,
            "awayScore": None,
            "time": "21:00",
            "league": "FIFA World Cup",
            "status": "SCHEDULED",
            "date": today,
            "timestamp": None,
            "rawJson": None,
            "updatedAt": updated_at,
        },
    ]
