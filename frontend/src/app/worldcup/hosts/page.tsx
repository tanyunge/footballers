import Link from 'next/link';

const hostCountries = [
  {
    name: 'United States',
    role: 'Primary host',
    summary:
      'The United States is carrying the largest operational share of the 2026 tournament, from marquee knockout fixtures to the final itself.',
    notes: [
      'Large venue inventory with strong event infrastructure',
      'Long travel distances will shape rest and logistics',
      'Commercial scale will define much of the tournament atmosphere'
    ]
  },
  {
    name: 'Mexico',
    role: 'Historic co-host',
    summary:
      'Mexico brings deep World Cup history and a football culture that naturally raises the emotional temperature of the tournament.',
    notes: [
      'First nation to host matches in three different World Cups',
      'Strong stadium culture and high public engagement',
      'A bridge between tournament heritage and the new 48-team era'
    ]
  },
  {
    name: 'Canada',
    role: 'Growth market',
    summary:
      'Canada gives the tournament a different pace and tone, with modern venues and a national team ecosystem on the rise.',
    notes: [
      'Helps expand the tournament beyond its traditional centers',
      'Adds northern travel and climate considerations',
      'Reflects football’s growing relevance in the Canadian market'
    ]
  }
];

export default function WorldCupHostsPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-12">
          <div className="eyebrow">World Cup Hosts</div>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">
            Three countries, one tournament, and a very different hosting model
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-8 text-[#aeb9b3]">
            The 2026 World Cup is not just larger because it has more teams. It also introduces a
            hosting structure that spreads the event across North America, forcing organisers,
            broadcasters, teams, and supporters to think in continental rather than national terms.
          </p>
        </section>

        <section className="section-shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {hostCountries.map((country) => (
              <article key={country.name} className="soft-card p-8">
                <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{country.role}</div>
                <h2 className="mt-4 text-3xl font-semibold text-white">{country.name}</h2>
                <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">{country.summary}</p>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-[#aab4ae]">
                  {country.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="soft-card p-8 md:p-10">
            <div className="eyebrow">Why it matters</div>
            <h2 className="mt-5 text-4xl font-bold text-white">A tournament shaped by scale and movement</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#9fa9a3]">
              In previous editions, host-country identity often defined the rhythm of the event. In
              2026, that identity will be more layered. Travel, broadcast windows, climate variation,
              and local crowd character will all shift from city to city, making flexibility a bigger
              competitive advantage than usual.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/worldcup/stadiums" className="button-primary">
                Explore stadiums
              </Link>
              <Link href="/worldcup" className="button-secondary">
                Back to World Cup hub
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
