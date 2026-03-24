import type { Article, Match } from "@footballers/shared-types";

import { articles as fallbackArticles } from "@/data/articles";
import { mockMatches as fallbackMatches } from "@/data/matches";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1";
const API_TIMEOUT_MS = 2500;

async function apiRequest<T>(
  path: string,
  fallback: T,
  init?: RequestInit & { next?: NextFetchRequestConfig }
): Promise<T> {
  try {
    const timeoutSignal = AbortSignal.timeout(API_TIMEOUT_MS);
    const signal = init?.signal
      ? AbortSignal.any([init.signal, timeoutSignal])
      : timeoutSignal;
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      signal,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
  } catch (error) {
    console.warn(`Falling back for ${path}`, error);
    return fallback;
  }
}

export function getArticles() {
  return apiRequest<Article[]>("/articles", fallbackArticles, {
    next: { revalidate: 300 },
  });
}

export async function getArticle(articleId: number) {
  const article = fallbackArticles.find((item) => item.id === articleId);

  if (!article) {
    throw new Error("Article not found");
  }

  return apiRequest<Article>(`/articles/${articleId}`, article, {
    next: { revalidate: 300 },
  });
}

export function getTodayMatches() {
  return apiRequest<Match[]>("/matches/today", fallbackMatches, {
    cache: "no-store",
  });
}
