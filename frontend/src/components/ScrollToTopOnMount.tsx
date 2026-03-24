'use client';

import { useLayoutEffect } from 'react';

export default function ScrollToTopOnMount() {
  useLayoutEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const previousHtmlBehavior = html.style.scrollBehavior;
    const previousBodyBehavior = body.style.scrollBehavior;

    html.style.scrollBehavior = 'auto';
    body.style.scrollBehavior = 'auto';

    const scrollToTop = () => {
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      body.scrollTop = 0;
    };

    scrollToTop();
    const interval = window.setInterval(scrollToTop, 50);
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      html.style.scrollBehavior = previousHtmlBehavior;
      body.style.scrollBehavior = previousBodyBehavior;
    }, 900);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
      html.style.scrollBehavior = previousHtmlBehavior;
      body.style.scrollBehavior = previousBodyBehavior;
    };
  }, []);

  return null;
}
