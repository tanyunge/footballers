import { LEGAL_COPY } from '@/lib/legal-copy';

export default function PrivacyPage() {
  const content = LEGAL_COPY.privacy;

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel max-w-4xl p-8 md:p-10">
          <div className="eyebrow">{content.eyebrow}</div>
          <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            {content.title}
          </h1>

          <div className="mt-8 space-y-6 text-base leading-8 text-[#a3aea8]">
            {content.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                id={paragraph.startsWith('Cookies may be used') ? 'cookies' : undefined}
                className={paragraph.startsWith('Cookies may be used') ? 'scroll-mt-28' : undefined}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
