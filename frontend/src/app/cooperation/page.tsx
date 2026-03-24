import Link from 'next/link';

const solutions = [
  'Brand awareness campaigns within sports content environments',
  'Performance-driven user acquisition',
  'Event-based activations during key matches and tournaments',
  'Football-focused audience targeting',
];

const advantages = [
  'Sports-native audience with high engagement',
  'Real-time traffic peaks driven by live matches',
  'Proprietary media ecosystem and owned inventory',
  'Brand-safe and compliant sports environments',
];

const targetingItems = [
  'Geographic distribution across football markets',
  'User behavior during live matches',
  'Interest segmentation within sports audiences',
];

export default function CooperationPage() {
  return (
    <div className="section-shell">
      <div className="container-shell">
        <div className="mx-auto max-w-6xl">
          <section className="glass-panel relative overflow-hidden p-8 md:p-10">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-16 top-0 h-44 w-44 rounded-full bg-[#54b87e]/9 blur-3xl" />
              <div className="absolute right-0 top-6 h-52 w-52 rounded-full bg-[#d9b359]/6 blur-3xl" />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.02),transparent_42%)]" />
            </div>

            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:items-end">
              <div className="max-w-4xl">
                <div className="eyebrow">Cooperation</div>
                <h1 className="mt-6 whitespace-nowrap text-[clamp(1.9rem,4.2vw,3.2rem)] font-bold leading-tight text-[#eef3f0]">
                  Grow With Footballers
                </h1>
              </div>

              <div className="rounded-[1.5rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] p-5">
                <div className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#8db79d]">
                  Sports Platform
                </div>
                <p className="mt-4 text-sm leading-7 text-[#b5c0ba]">
                  Built for football audiences, editorial relevance, and structured brand collaboration.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="soft-card h-full border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.012))] p-8">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#8db79d]">
                What We Can Do
              </div>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#d7dfda]">
                We help brands connect with highly engaged football audiences through tailored solutions:
              </p>
              <ul className="mt-8 space-y-4">
                {solutions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-[#aeb8b3]">
                    <span className="mt-[0.65rem] h-1.5 w-1.5 rounded-full bg-[#84b594]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              </div>

              <div className="glass-panel relative h-full overflow-hidden p-8">
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#54b87e]/6 blur-3xl" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
                </div>
                <div className="relative">
                  <div className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#b8aa7a]">
                    Why Footballers
                  </div>
                  <ul className="mt-6 space-y-4">
                    {advantages.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-7 text-[#d7dfda]">
                        <span className="mt-[0.65rem] h-1.5 w-1.5 rounded-full bg-[#d9b359]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative h-full overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.012))] p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(84,184,126,0.07),transparent_42%)]" />
                <div className="relative">
                  <div className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#8db79d]">
                    Traffic &amp; Targeting
                  </div>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[#d7dfda]">
                    Our platform enables precision targeting based on:
                  </p>
                  <ul className="mt-8 space-y-4">
                    {targetingItems.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-7 text-[#aeb8b3]">
                        <span className="mt-[0.65rem] h-1.5 w-1.5 rounded-full bg-[#84b594]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center lg:justify-end">
              <Link href="/contact" className="button-primary">
                Contact us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
