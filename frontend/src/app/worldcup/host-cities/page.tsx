import Link from 'next/link';

const cityLenses = [
  {
    city: 'New York / New Jersey',
    angle: 'Final-stage scale',
    text:
      'This corridor represents the tournament at its most global and commercial, with the kind of event gravity expected from semifinal and final-week football.'
  },
  {
    city: 'Mexico City',
    angle: 'Altitude and heritage',
    text:
      'Few World Cup locations carry more historical texture. The football culture is immediate, and the physical conditions add a layer of tactical intrigue.'
  },
  {
    city: 'Los Angeles',
    angle: 'Diaspora atmosphere',
    text:
      'A broad mix of supporter communities could make this one of the most emotionally diverse settings of the tournament.'
  },
  {
    city: 'Toronto',
    angle: 'Modern tournament gateway',
    text:
      'Toronto reflects football growth in Canada and offers a different urban tone from the tournament’s larger U.S. event markets.'
  }
];

export default function WorldCupHostCitiesPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-12">
          <div className="eyebrow">Host Cities</div>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">
            The city map tells its own World Cup story
          </h1>
          <p className="mt-6 max-w-3xl text-sm leading-8 text-[#aeb9b3]">
            Host cities are more than logistics markers. They shape the emotional tone of the month,
            influence supporter movement, and help explain why one tournament can feel like many
            different football worlds stitched together.
          </p>
        </section>

        <section className="section-shell">
          <div className="grid gap-6 md:grid-cols-2">
            {cityLenses.map((city) => (
              <article key={city.city} className="soft-card p-8">
                <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{city.angle}</div>
                <h2 className="mt-4 text-3xl font-semibold text-white">{city.city}</h2>
                <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">{city.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="flex flex-wrap gap-4">
            <Link href="/worldcup/stadiums" className="button-primary">
              See stadium themes
            </Link>
            <Link href="/worldcup" className="button-secondary">
              Back to hub
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
