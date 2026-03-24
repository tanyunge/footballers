import { notFound } from 'next/navigation';

import ImageWithFallback from '@/components/ImageWithFallback';
import RelativeArticleDate from '@/components/RelativeArticleDate';
import ScrollToTopOnMount from '@/components/ScrollToTopOnMount';
import { getArticle } from '@/lib/api';

export default async function ArticlePage({ params }: { params: { id: string } }) {
  const articleId = parseInt(params.id, 10);

  if (Number.isNaN(articleId)) {
    notFound();
  }

  let article;

  try {
    article = await getArticle(articleId);
  } catch {
    notFound();
  }

  if (!article) {
    notFound();
  }

  return (
    <div className="section-shell">
      <ScrollToTopOnMount />
      <div className="container-shell">
        <article className="glass-panel overflow-hidden p-8 md:p-10">
          <a href="/articles" className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
            Back to all articles
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {article.category ? (
              <span className="rounded-full bg-[#153025] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9ce0b9]">
                {article.category}
              </span>
            ) : null}
            {article.readingTime ? (
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#9eaaa3]">
                {article.readingTime}
              </span>
            ) : null}
          </div>

          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-bold text-white md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-sm tracking-[0.12em] text-[#87948c]">
            <RelativeArticleDate articleId={article.id} date={article.date} />
          </p>

          <div className="my-8 overflow-hidden rounded-[1.5rem] bg-gray-800">
            <ImageWithFallback
              src={article.image}
              alt={article.title}
              className="aspect-[16/9] w-full md:aspect-[16/8.6]"
              imageClassName="object-cover"
              fallbackSeed={`article-${article.id}`}
              fallbackSize="1200/675"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.18fr_0.82fr]">
            <div className="text-sm text-[#819087]">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Story type</div>
                <div className="mt-2 text-white">{article.category ?? 'Feature / analysis'}</div>
              </div>
              {article.tags?.length ? (
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-[#9ce0b9]">Key tags</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#153025] px-3 py-1 text-xs font-medium text-[#9ce0b9]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="max-w-none">
              <p className="mb-6 text-lg leading-8 text-[#c8d0cb]">{article.description}</p>
              <p className="whitespace-pre-line text-base leading-8 text-[#aab5af]">{article.content}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
