import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { Shell } from './App';
import en from './locales/en';
import si from './locales/si';
import ta from './locales/ta';
import { LANGS, withLang, type Lang } from './lib/lang';
import { HIDDEN_PATHS, PUBLIC_PATHS, pageUrl } from './lib/site';
import { fontLink } from './context/LanguageContext';
import { FLAVOURS } from './data/flavours';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import FlavourPage from './pages/Flavour';
import Distributors from './pages/Distributors';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import NotFound from './pages/NotFound';

// Used only while building (scripts/prerender.mjs): turns each page into plain HTML, so search engines,
// WhatsApp previews and AI assistants can read it without running any script.
const WORDS = { en, si, ta };
const PAGES: Record<string, React.ReactNode> = {
  '/': <Home />,
  '/about': <About />,
  '/contact': <Contact />,
  '/distributors': <Distributors />,
  '/privacy-policy': <PrivacyPolicy />,
  '/terms-of-service': <TermsOfService />,
};
FLAVOURS.forEach((f) => { PAGES[`/flavours/${f.id}`] = <FlavourPage id={f.id} />; });

export const paths = [...PUBLIC_PATHS, ...HIDDEN_PATHS];
export { PUBLIC_PATHS, LANGS, withLang, pageUrl, fontLink };

export const render = (lang: Lang, path: string) => {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={withLang(lang, path)}>
        <Shell words={{ lang, t: WORDS[lang] }}>{PAGES[path] ?? <NotFound />}</Shell>
      </StaticRouter>
    </HelmetProvider>,
  );
  const { title, meta, link, script } = context.helmet!;
  return { html, head: [title, meta, link, script].map((x) => x.toString()).join('\n    ') };
};
