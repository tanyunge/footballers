import Link from 'next/link';
import { notFound } from 'next/navigation';

import RelativeArticleDate from '@/components/RelativeArticleDate';
import { getArticles } from '@/lib/api';
import { getArticleCategories, getArticlesByCategory, slugifyCategory } from '@/lib/article-taxonomy';

export async function generateStaticParams() {
  const articles = await getArticles();
  return getArticleCategories(articles).map((category) => ({
    slug: slugifyCategory(category),
  }));
}

export default async function ArticleCategoryPage({ params }: { params: { slug: string } }) {
  const articles = await getArticles();
  const filteredArticles = getArticlesByCategory(articles, params.slug);

  if (filteredArticles.length === 0) {
    notFound();
  }

  const [lead, ...rest] = filteredArticles;
  const categoryName = lead.category ?? 'Category';
  const categories = getArticleCategories(articles);
  const relatedArticles = articles
    .filter((article) => article.category !== categoryName)
    .slice(0, 3);

  return (
    <div className="section-shell">
      <div className="container-shell">
        <section className="glass-panel relative overflow-hidden p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(84,184,126,0.18),_transparent_32%)]" />
          <div className="relative max-w-4xl">
            <div className="eyebrow">Article Category</div>
            <h1 className="mt-6 text-balance text-5xl font-bold text-white md:text-6xl">
              {categoryName}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#a9b4ae]">
              A focused archive for readers who want this editorial lane without scanning the full article desk.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/articles/category/${slugifyCategory(category)}`}
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] transition-colors ${
                    category === categoryName
                      ? 'bg-[#153025] text-[#9ce0b9]'
                      : 'border border-white/10 bg-white/5 text-[#a2b0a8] hover:text-white'
                  }`}
                >
                  {category}
                </Link>
              ))}
              <Link href="/articles" className="button-secondary">
                View all articles
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="soft-card p-8 md:p-10">
            <div className="mb-4 flex items-center gap-3 text-sm text-[#9ce0b9]">
              <span className="h-2 w-2 rounded-full bg-[#54b87e]" />
              Featured in {categoryName}
            </div>
            <p className="text-sm text-[#7f8c84]">
              <RelativeArticleDate articleId={lead.id} date={lead.date} />
              {lead.readingTime ? ` / ${lead.readingTime}` : ''}
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold text-white">{lead.title}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#a6b1ab]">{lead.description}</p>
            <Link href={`/articles/${lead.id}`} scroll className="button-primary mt-8">
              Read article
            </Link>
          </div>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((article) => (
            <article key={article.id} className="soft-card p-7">
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#7d8a82]">
                <RelativeArticleDate articleId={article.id} date={article.date} />
                {article.readingTime ? <span>{article.readingTime}</span> : null}
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-white">{article.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#9da8a2]">{article.description}</p>
              <Link
                href={`/articles/${article.id}`}
                scroll
                className="mt-6 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
              >
                Open article
              </Link>
            </article>
          ))}
        </section>

        <section className="mt-8">
          <div className="soft-card p-8 md:p-10">
            <div className="eyebrow">Related Reading</div>
            <h2 className="mt-5 text-4xl font-bold text-white">Step sideways into another editorial lane</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((article) => (
                <article key={article.id} className="rounded-[1.5rem] border border-white/8 bg-white/4 p-6">
                  {article.category ? (
                    <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">{article.category}</div>
                  ) : null}
                  <h3 className="mt-3 text-2xl font-semibold text-white">{article.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#9da8a2]">{article.description}</p>
                  <Link
                    href={`/articles/${article.id}`}
                    scroll
                    className="mt-6 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
                  >
                    Read article
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
