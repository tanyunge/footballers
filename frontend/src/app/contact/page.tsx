const contactStreams = [
  {
    label: 'Editorial',
    accentClassName: 'text-[#8db79d]',
    title: 'Editorial feedback',
    description: 'Share corrections, suggest improvements, or flag stories we should follow.',
  },
  {
    label: 'Partnership',
    accentClassName: 'text-[#b8aa7a]',
    title: 'Partnerships',
    description: 'For sponsorships, campaigns, co-created content, or editorial collaborations.',
  },
  {
    label: 'Reader',
    accentClassName: 'text-[#98a7c0]',
    title: 'Reader notes',
    description: 'If you want a section expanded, a team guide added, or a topic covered, let us know.',
  },
];

export default function Contact() {
  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel relative overflow-hidden p-8 md:p-10">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-[#54b87e]/10 blur-3xl" />
            <div className="absolute right-0 top-6 h-48 w-48 rounded-full bg-[#d9b359]/7 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.02),transparent_45%)]" />
          </div>

          <div className="relative">
          <div className="eyebrow">Contact</div>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold text-[#eef3f0] md:text-6xl">
            Get in touch about coverage, partnerships, or feedback
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#b5c0ba]">
            <span className="block">Footballers is evolving.</span>
            <span className="block">
              We welcome editorial ideas, partnership inquiries, and corrections.
            </span>
          </p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="grid gap-6">
            {contactStreams.map((stream) => (
              <article
                key={stream.title}
                className="soft-card border-white/[0.08] bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.012))] p-8"
              >
                <div
                  className={`text-[11px] uppercase tracking-[0.28em] ${stream.accentClassName}`}
                >
                  {stream.label}
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-[#eef3f0]">{stream.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#9da8a2]">{stream.description}</p>
              </article>
            ))}
          </div>

          <div className="glass-panel relative overflow-hidden p-8">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#54b87e]/7 blur-3xl" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0))]" />
            </div>

            <div className="relative">
            <div className="text-[11px] uppercase tracking-[0.28em] text-[#8db79d]">
              Primary contact
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-[#eef3f0]">
              Email is the best way to reach us.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#9da8a2]">
              If your message is time-sensitive, include a short subject line indicating the topic.
            </p>
            <a
              href="mailto:contact@footballers.life"
              className="mt-8 inline-flex rounded-full border border-[#54b87e]/30 bg-[#54b87e]/10 px-5 py-3 text-base font-semibold text-[#caeed7] transition-colors hover:bg-[#54b87e]/18 hover:text-white"
            >
              contact@footballers.life
            </a>

            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] px-5 py-3 shadow-[0_12px_28px_rgba(0,0,0,0.16)]">
                  <span className="text-lg font-semibold text-[#eef3f0]">
                    Connect with Footballers
                  </span>
                  <a
                    href="https://www.linkedin.com/company/wonderfulfootballerslife"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Visit Footballers on LinkedIn"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#aab7b0] transition-colors hover:border-[#54b87e]/35 hover:text-white"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-current"
                    >
                      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6A2.5 2.5 0 0 1 0 3.5C0 2.12 1.11 1 2.49 1a2.5 2.5 0 0 1 2.49 2.5ZM.5 8h4V24h-4V8Zm7 0h3.84v2.19h.06c.53-1.01 1.84-2.19 3.79-2.19 4.05 0 4.8 2.67 4.8 6.14V24h-4v-6.96c0-1.66-.03-3.79-2.31-3.79-2.31 0-2.66 1.8-2.66 3.67V24h-4V8Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
