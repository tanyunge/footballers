import Link from 'next/link';

const stadiumThemes = [
  {
    title: 'Travel load',
    text:
      'North American geography means teams may face much longer travel windows than in more compact tournaments, making squad rotation and recovery planning more important.'
  },
  {
    title: 'Venue personality',
    text:
      'Some matches will land in NFL-scale arenas built for spectacle, while others will lean more heavily on local supporter culture and regional football identity.'
  },
  {
    title: 'Climate variation',
    text:
      'Weather and kickoff conditions could vary dramatically across the host map, affecting tempo, hydration, and match preparation.'
  },
  {
    title: 'Crowd distribution',
    text:
      'The spread of diaspora communities across host cities should create distinct atmospheres and could materially influence matchday energy.'
  }
];

export default function WorldCupStadiumsPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-12">
          <div className="eyebrow">Stadiums And Cities</div>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">
            The venue map will shape how the 2026 World Cup feels
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-8 text-[#aeb9b3]">
            Stadiums are not just containers for matches. In a tournament spread across 16 cities,
            they influence travel, atmosphere, recovery patterns, and even how supporters experience
            the narrative from week to week.
          </p>
        </section>

        <section className="section-shell">
          <div className="grid gap-6 md:grid-cols-2">
            {stadiumThemes.map((theme) => (
              <article key={theme.title} className="soft-card p-8">
                <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{theme.title}</div>
                <p className="mt-5 text-sm leading-7 text-[#9fa9a3]">{theme.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="flex flex-wrap gap-4">
            <Link href="/worldcup" className="button-secondary">
              Back to World Cup hub
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
