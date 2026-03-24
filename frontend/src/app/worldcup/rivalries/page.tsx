import Link from 'next/link';

const rivalries = [
  {
    pairing: 'Argentina vs Germany',
    theme: 'Final-stage repetition',
    text:
      'Few rivalries say more about tournament gravity. Repeated finals and knockout meetings turn every new chapter into a conversation with the past.'
  },
  {
    pairing: 'Brazil vs Argentina',
    theme: 'Identity and comparison',
    text:
      'This rivalry lives beyond individual tournaments, but the World Cup gives it a global stage where style, expectation, and legacy collide.'
  },
  {
    pairing: 'England vs Germany',
    theme: 'Memory and narrative',
    text:
      'The emotional charge here comes from decades of retelling, where famous goals and disputed moments stay active in football culture.'
  },
  {
    pairing: 'Netherlands vs Spain',
    theme: 'Era-defining clash',
    text:
      'Some rivalries are tied to one tactical moment in history, and this pairing still carries echoes of a particular football age.'
  }
];

export default function WorldCupRivalriesPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-12">
          <div className="eyebrow">Rivalries</div>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">
            Some World Cup fixtures arrive with history already attached
          </h1>
        </section>

        <section className="section-shell">
          <div className="grid gap-6 md:grid-cols-2">
            {rivalries.map((rivalry) => (
              <article key={rivalry.pairing} className="soft-card p-8">
                <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{rivalry.theme}</div>
                <h2 className="mt-4 text-3xl font-semibold text-white">{rivalry.pairing}</h2>
                <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">{rivalry.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="flex flex-wrap gap-4">
            <Link href="/worldcup/teams" className="button-primary">
              Compare national teams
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
