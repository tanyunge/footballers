export type LegalKind = 'privacy' | 'terms' | 'cookies';

type LegalEntry = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
};

export const LEGAL_COPY: Record<LegalKind, LegalEntry> = {
  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy',
    paragraphs: [
      'We collect limited data to improve site performance and the overall reading experience.',
      'This may include basic analytics data such as page views, device type, and general location.',
      'We do not collect sensitive personal information, and we do not sell or share user data with third parties.',
      'Cookies may be used to support site functionality and performance measurement.',
      'By using this site, you agree to the use of such data for these purposes.',
    ],
  },
  terms: {
    eyebrow: 'Terms',
    title: 'Terms',
    paragraphs: [
      'This site provides editorial football content for informational purposes.',
      'While we aim for accuracy and relevance, we do not guarantee that all content is complete or up to date.',
      'Content reflects editorial perspectives and should not be considered professional or financial advice.',
      'By accessing and using this site, you agree to these terms.',
    ],
  },
  cookies: {
    eyebrow: 'Cookies',
    title: 'Cookies',
    paragraphs: [
      'We use cookies to improve your experience and better understand how the site is being read.',
      'Cookies support basic site functionality and simple performance measurement.',
      'By continuing to use the site, you agree to that limited use.',
    ],
  },
};
