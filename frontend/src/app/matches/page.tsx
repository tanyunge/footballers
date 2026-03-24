import Matches from '@/components/Matches';

export default function MatchesPage() {
  return (
    <div className="section-shell pt-10">
      <div className="container-shell">
        <section className="glass-panel relative overflow-hidden p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(84,184,126,0.18),_transparent_32%)]" />
          <div className="relative max-w-4xl">
            <div className="eyebrow">Scores & Fixtures</div>
            <h1 className="mt-6 text-balance text-5xl font-bold text-white md:text-6xl">
              A calm read of the day&apos;s football schedule
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#a9b4ae]">
              Follow the current fixture window, recent results, and live matches without losing the
              broader editorial tone of the site.
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="soft-card p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">What&apos;s here</div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Fast scanning</h2>
            <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">
              Move quickly between live matches, upcoming fixtures, and completed results without
              losing the competition context.
            </p>
          </div>
          <div className="soft-card p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#9ce0b9]">Reading mode</div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Daily check-in</h2>
            <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">
              This is the page for readers who want a calmer scoreboard surface before jumping into
              deeper stories or tournament explainers.
            </p>
          </div>
          <div className="glass-panel p-8">
            <div className="text-sm uppercase tracking-[0.24em] text-[#8ca79a]">Editorial bridge</div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Scores in context</h2>
            <p className="mt-4 text-sm leading-7 text-[#9fa9a3]">
              Match pages work best when they help readers scan results, then guide them back into
              analysis and tournament context elsewhere on the site.
            </p>
          </div>
        </section>
      </div>

      <Matches variant="page" />
    </div>
  );
}
