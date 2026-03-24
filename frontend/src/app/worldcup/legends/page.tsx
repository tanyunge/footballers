import Link from 'next/link';

const legends = [
  {
    name: 'Pele',
    angle: 'The early global icon',
    text:
      'Pele turned World Cup excellence into worldwide football mythology and remains the benchmark for youthful tournament impact.'
  },
  {
    name: 'Diego Maradona',
    angle: 'The force of one player',
    text:
      'Maradona’s 1986 campaign still shapes how people talk about carrying a nation through a tournament under immense pressure.'
  },
  {
    name: 'Zinedine Zidane',
    angle: 'Composure at the summit',
    text:
      'Zidane represents the kind of technical authority that can change the feel of a knockout match before the scoreline does.'
  },
  {
    name: 'Marta and the women’s World Cup generation',
    angle: 'Expanding the legend frame',
    text:
      'A strong tournament archive should also acknowledge how football legend is broader than one competition, one era, or one category.'
  }
];

export default function WorldCupLegendsPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-12">
          <div className="eyebrow">Legends</div>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">
            Great tournament figures give history a human shape
          </h1>
        </section>

        <section className="section-shell">
          <div className="grid gap-6 md:grid-cols-2">
            {legends.map((legend) => (
              <article key={legend.name} className="soft-card p-8">
                <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{legend.angle}</div>
                <h2 className="mt-4 text-3xl font-semibold text-white">{legend.name}</h2>
                <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">{legend.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="soft-card p-8 md:p-10">
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/articles" className="button-primary">
                Read longer features
              </Link>
              <Link href="/worldcup" className="button-secondary">
                Back to hub
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
