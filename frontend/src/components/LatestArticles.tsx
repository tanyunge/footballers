import Image from 'next/image';
import Link from 'next/link';

import RelativeArticleDate from '@/components/RelativeArticleDate';
import { getArticles } from '@/lib/api';

export default async function LatestArticles() {
  const articles = await getArticles();
  const latestArticles = [...articles]
    .sort((left, right) => {
      const dateDifference = new Date(right.date).getTime() - new Date(left.date).getTime();

      if (dateDifference !== 0) {
        return dateDifference;
      }

      return right.id - left.id;
    })
    .slice(0, 7);

  const [
    featuredArticle,
    leadSecondaryArticle,
    rightFeatureArticle,
    ...compactArticles
  ] = latestArticles;

  return (
    <section className="section-shell pt-10 md:pt-14" id="latest-news">
      <div className="container-shell">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">From The Game</div>
            <h2 className="mt-5 max-w-3xl text-balance text-4xl font-bold text-white">
              What we&apos;re reading
            </h2>
          </div>
          <Link href="/articles" className="text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white">
            See all stories
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
          <div className="space-y-6">
            {featuredArticle && (
              <article className="soft-card relative overflow-hidden p-5 md:p-6">
                <div className="absolute inset-x-0 top-0 h-[68%] bg-[radial-gradient(circle_at_top_right,_rgba(84,184,126,0.16),_transparent_32%)]" />
                <div className="relative">
                  <div className="relative mb-4 aspect-[16/8] overflow-hidden rounded-[1.35rem] border border-white/8 bg-[#0a110f]">
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,10,0.06),rgba(6,12,10,0.32))]" />
                  </div>
                  <div className="mb-2 flex items-center gap-3 text-sm text-[#9ce0b9]">
                    <span className="h-2 w-2 rounded-full bg-[#54b87e]" />
                    {featuredArticle.category ?? 'Lead editorial'}
                  </div>
                  <p className="text-sm text-[#7f8c84]">
                    <RelativeArticleDate articleId={featuredArticle.id} date={featuredArticle.date} />
                    {featuredArticle.readingTime ? ` / ${featuredArticle.readingTime}` : ''}
                  </p>
                  <h3 className="mt-3 max-w-xl text-[1.8rem] font-semibold leading-tight text-white md:text-[2.05rem]">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-7 text-[#a9b3ad]">
                    {featuredArticle.description}
                  </p>
                  {featuredArticle.tags?.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {featuredArticle.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full bg-[#153025] px-3 py-1 text-xs font-medium text-[#9ce0b9]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <Link
                    href={`/articles/${featuredArticle.id}`}
                    scroll
                    className="mt-5 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
                  >
                    Read story
                  </Link>
                </div>
              </article>
            )}

            {leadSecondaryArticle ? (
              <article className="soft-card p-6 transition-colors duration-300 hover:border-[#54b87e]/20">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.2rem] border border-white/8 bg-[#0a110f]">
                  <Image
                    src={leadSecondaryArticle.image}
                    alt={leadSecondaryArticle.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,10,0.08),rgba(6,12,10,0.38))]" />
                </div>
                <p className="mt-5 text-sm text-[#7f8c84]">
                  <RelativeArticleDate articleId={leadSecondaryArticle.id} date={leadSecondaryArticle.date} />
                  {leadSecondaryArticle.readingTime ? ` / ${leadSecondaryArticle.readingTime}` : ''}
                </p>
                <h3 className="mt-5 text-[1.45rem] font-semibold leading-tight text-white">
                  {leadSecondaryArticle.title}
                </h3>
                <Link
                  href={`/articles/${leadSecondaryArticle.id}`}
                  scroll
                  className="mt-4 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
                >
                  Read story
                </Link>
              </article>
            ) : null}
          </div>

          <div className="space-y-6">
            {rightFeatureArticle ? (
              <article className="soft-card p-6 transition-colors duration-300 hover:border-[#54b87e]/20">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.2rem] border border-white/8 bg-[#0a110f]">
                  <Image
                    src={rightFeatureArticle.image}
                    alt={rightFeatureArticle.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,10,0.08),rgba(6,12,10,0.38))]" />
                </div>
                <p className="mt-5 text-sm text-[#7f8c84]">
                  <RelativeArticleDate articleId={rightFeatureArticle.id} date={rightFeatureArticle.date} />
                  {rightFeatureArticle.readingTime ? ` / ${rightFeatureArticle.readingTime}` : ''}
                </p>
                <h3 className="mt-5 text-[1.45rem] font-semibold leading-tight text-white">
                  {rightFeatureArticle.title}
                </h3>
                <Link
                  href={`/articles/${rightFeatureArticle.id}`}
                  scroll
                  className="mt-4 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
                >
                  Read story
                </Link>
              </article>
            ) : null}

            <div className="rounded-[1.5rem] border border-white/5 bg-[#0d1412]/64">
              {compactArticles.map((article, index) => (
                  <article
                    key={article.id}
                    className={`p-5 transition-colors duration-300 hover:bg-white/[0.02] ${
                      index > 0 ? 'border-t border-white/5' : ''
                    }`}
                  >
                    <div className="flex gap-4">
                      <div className="relative h-28 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/5 bg-[#0a110f] sm:h-32 sm:w-40">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,10,0.08),rgba(6,12,10,0.3))]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3 text-sm text-[#7b8880]">
                          <RelativeArticleDate articleId={article.id} date={article.date} />
                          {article.readingTime ? <span>{article.readingTime}</span> : null}
                        </div>
                        <h3 className="mt-3 max-w-xl text-[1.16rem] font-semibold leading-snug text-white">
                          {article.title}
                        </h3>
                        <Link
                          href={`/articles/${article.id}`}
                          scroll
                          className="mt-4 inline-flex text-sm font-medium text-[#9ce0b9] transition-colors hover:text-white"
                        >
                          Read story
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/for-fans-for-fun"
            className="group relative block overflow-hidden rounded-[1.8rem] border border-white/8 bg-[linear-gradient(135deg,rgba(13,20,18,0.92)_0%,rgba(14,24,20,0.88)_58%,rgba(23,39,30,0.84)_100%)] p-5 shadow-[0_18px_54px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-[#54b87e]/20 hover:shadow-[0_22px_60px_rgba(0,0,0,0.22)] sm:p-6"
          >
            <div className="absolute inset-y-0 right-0 w-[36%] bg-[radial-gradient(circle_at_right_center,rgba(84,184,126,0.16)_0%,rgba(84,184,126,0.08)_26%,transparent_70%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(156,224,185,0.3)_50%,transparent_100%)]" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <div className="eyebrow">
                  For Fans, For Fun
                </div>
                <div className="mt-4 text-[1.2rem] font-semibold leading-snug text-white sm:text-[1.32rem]">
                  Polls, fan picks, and a quiz
                </div>
              </div>

              <div className="inline-flex items-center gap-3 self-start rounded-full border border-[#54b87e]/18 bg-[#112019]/76 px-4 py-2.5 text-sm font-medium text-[#dff2e7] transition-all duration-300 group-hover:border-[#54b87e]/30 group-hover:bg-[#14261d]/88">
                Explore
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#54b87e]/16 text-[#9ce0b9] transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
