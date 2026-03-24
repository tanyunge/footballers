const HOUR_IN_MS = 60 * 60 * 1000;
const DAY_IN_MS = 24 * HOUR_IN_MS;
const DEFAULT_PUBLISH_HOUR = 12;
const ARTICLE_PUBLISH_TIMES: Record<number, string> = {
  1: '2026-03-20T09:15:00',
  2: '2026-03-19T14:20:00',
  3: '2026-03-18T18:10:00',
  4: '2026-03-17T11:40:00',
  5: '2026-03-16T16:05:00',
  6: '2026-03-15T08:30:00',
  7: '2026-03-23T15:20:00',
  8: '2026-03-23T09:10:00',
};

function isDateOnlyValue(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function parseArticleDate(value: string) {
  if (isDateOnlyValue(value)) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day, DEFAULT_PUBLISH_HOUR, 0, 0, 0);
  }

  return new Date(value);
}

export function getArticlePublishDate(articleId: number | undefined, date: string) {
  if (articleId && ARTICLE_PUBLISH_TIMES[articleId]) {
    return new Date(ARTICLE_PUBLISH_TIMES[articleId]);
  }

  return parseArticleDate(date);
}

export function formatAbsoluteArticleDate(value: string | Date) {
  const date = value instanceof Date ? value : parseArticleDate(value);

  if (Number.isNaN(date.getTime())) {
    return typeof value === 'string' ? value : '';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .replace(',', '');
}

export function formatRelativeArticleDate(value: string, now = new Date()) {
  const publishedAt = parseArticleDate(value);

  if (Number.isNaN(publishedAt.getTime())) {
    return value;
  }

  const timeDifference = now.getTime() - publishedAt.getTime();

  if (timeDifference < 0) {
    return formatAbsoluteArticleDate(publishedAt);
  }

  if (timeDifference < DAY_IN_MS) {
    const hours = Math.max(1, Math.floor(timeDifference / HOUR_IN_MS));
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  }

  if (timeDifference <= 7 * DAY_IN_MS) {
    const days = Math.max(1, Math.floor(timeDifference / DAY_IN_MS));
    return `${days} day${days === 1 ? '' : 's'} ago`;
  }

  return formatAbsoluteArticleDate(publishedAt);
}

export function formatRelativeArticlePublishDate(articleId: number | undefined, date: string, now = new Date()) {
  const publishedAt = getArticlePublishDate(articleId, date);

  if (Number.isNaN(publishedAt.getTime())) {
    return date;
  }

  const timeDifference = now.getTime() - publishedAt.getTime();

  if (timeDifference < 0) {
    return formatAbsoluteArticleDate(publishedAt);
  }

  if (timeDifference < DAY_IN_MS) {
    const hours = Math.max(1, Math.floor(timeDifference / HOUR_IN_MS));
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  }

  if (timeDifference <= 7 * DAY_IN_MS) {
    const days = Math.max(1, Math.floor(timeDifference / DAY_IN_MS));
    return `${days} day${days === 1 ? '' : 's'} ago`;
  }

  return formatAbsoluteArticleDate(publishedAt);
}
