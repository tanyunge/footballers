import Link from 'next/link';

const records = [
  {
    title: 'Most titles',
    value: 'Brazil - 5',
    context: 'No nation has matched Brazil’s combination of longevity, style memory, and winning ceiling at the World Cup.'
  },
  {
    title: 'Most goals by a player',
    value: 'Miroslav Klose - 16',
    context: 'The modern scoring record is a reminder that tournament greatness is often about sustained presence across cycles.'
  },
  {
    title: 'Youngest champion',
    value: 'Pele - 17',
    context: 'Some records are also myths of football history, and few are more enduring than Pele’s emergence in 1958.'
  },
  {
    title: 'Largest final attendance',
    value: '1950 final - 170,000+',
    context: 'The Maracana remains one of the defining symbols of scale, pressure, and drama in the tournament’s history.'
  }
];

export default function WorldCupRecordsPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel p-8 md:p-12">
          <div className="eyebrow">Records</div>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-bold text-white md:text-6xl">
            World Cup records help explain what greatness looks like
          </h1>
        </section>

        <section className="section-shell">
          <div className="grid gap-6 md:grid-cols-2">
            {records.map((record) => (
              <article key={record.title} className="soft-card p-8">
                <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">{record.title}</div>
                <h2 className="mt-4 text-3xl font-semibold text-white">{record.value}</h2>
                <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">{record.context}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell pt-0">
          <div className="flex flex-wrap gap-4">
            <Link href="/worldcup" className="button-secondary">
              Back to hub
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
