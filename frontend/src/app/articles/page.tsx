import Image from 'next/image';
import Link from 'next/link';

import RelativeArticleDate from '@/components/RelativeArticleDate';
import { getArticles } from '@/lib/api';
import { getArticleCategories, slugifyCategory } from '@/lib/article-taxonomy';

export default async function ArticlesPage() {
  const articles = await getArticles();
  const [lead, ...rest] = articles;
  const categories = ['All', ...getArticleCategories(articles)];

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel relative overflow-hidden p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(84,184,126,0.18),_transparent_32%)]" />
          <div className="relative max-w-4xl">
            <div className="eyebrow">Insights</div>
            <h1 className="mt-6 text-balance text-5xl font-bold text-white md:text-6xl">
              Reporting, analysis, and football stories
            </h1>
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                category === 'All' ? (
                  <span key={category} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#a2b0a8]">
                    {category}
                  </span>
                ) : (
                  <Link
                    key={category}
                    href={`/articles/category/${slugifyCategory(category)}`}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#a2b0a8] transition-colors hover:border-[#54b87e]/40 hover:text-white"
                  >
                    {category}
                  </Link>
                )
              ))}
            </div>
          </div>
        </section>

        {lead && (
          <section className="mt-8">
            <div className="soft-card p-8 md:p-10">
              <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-[1.35rem] border border-white/8 bg-[#0a110f]">
                <Image
                  src={lead.image}
                  alt={lead.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,10,0.08),rgba(6,12,10,0.34))]" />
              </div>
              <div className="mb-4 flex items-center gap-3 text-sm text-[#9ce0b9]">
                <span className="h-2 w-2 rounded-full bg-[#54b87e]" />
                {lead.category ?? 'Lead story'}
              </div>
              <p className="text-sm text-[#7f8c84]">
                <RelativeArticleDate articleId={lead.id} date={lead.date} />
                {lead.readingTime ? ` / ${lead.readingTime}` : ''}
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold text-white">{lead.title}</h2>
              {lead.tags?.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {lead.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#153025] px-3 py-1 text-xs font-medium text-[#9ce0b9]">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
              <Link
                href={`/articles/${lead.id}`}
                scroll
                className="mt-8 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
              >
                Read story
              </Link>
            </div>
          </section>
        )}

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((article) => (
            <article key={article.id} className="soft-card p-7">
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[1.2rem] border border-white/8 bg-[#0a110f]">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,10,0.08),rgba(6,12,10,0.34))]" />
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#7d8a82]">
                <RelativeArticleDate articleId={article.id} date={article.date} />
                {article.readingTime ? <span>{article.readingTime}</span> : null}
              </div>
              {article.category ? (
                <Link
                  href={`/articles/category/${slugifyCategory(article.category)}`}
                  className="mt-3 inline-flex text-xs uppercase tracking-[0.22em] text-[#9ce0b9] transition-colors hover:text-white"
                >
                  {article.category}
                </Link>
              ) : null}
              <h3 className="mt-3 text-2xl font-semibold text-white">{article.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#9da8a2]">{article.description}</p>
              {article.tags?.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#a8b5ae]">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
              <Link
                href={`/articles/${article.id}`}
                scroll
                className="mt-6 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
              >
                Read story
              </Link>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
