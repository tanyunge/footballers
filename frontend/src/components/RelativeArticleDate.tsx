'use client';

import { useEffect, useState } from 'react';

import {
  formatAbsoluteArticleDate,
  formatRelativeArticlePublishDate,
  getArticlePublishDate,
} from '@/lib/article-date';

type RelativeArticleDateProps = {
  articleId?: number;
  date: string;
  className?: string;
};

export default function RelativeArticleDate({ articleId, date, className }: RelativeArticleDateProps) {
  const [label, setLabel] = useState(() => formatRelativeArticlePublishDate(articleId, date));
  const publishDate = getArticlePublishDate(articleId, date);
  const absoluteDate = formatAbsoluteArticleDate(publishDate);
  const parsedDate = publishDate;
  const dateTime = Number.isNaN(parsedDate.getTime()) ? undefined : parsedDate.toISOString();

  useEffect(() => {
    setLabel(formatRelativeArticlePublishDate(articleId, date, new Date()));
  }, [articleId, date]);

  return (
    <time className={className} dateTime={dateTime} title={absoluteDate} suppressHydrationWarning>
      {label}
    </time>
  );
}
