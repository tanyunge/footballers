import type { Article } from '@footballers/shared-types';

export function slugifyCategory(category: string) {
  return category.toLowerCase().replace(/\s+/g, '-');
}

export function getArticleCategories(articles: Article[]) {
  return Array.from(
    new Set(
      articles
        .map((article) => article.category)
        .filter((category): category is string => Boolean(category))
    )
  );
}

export function getArticlesByCategory(articles: Article[], slug: string) {
  return articles.filter((article) => article.category && slugifyCategory(article.category) === slug);
}
