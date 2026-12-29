import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { splitPath } from '../lib/lang';
import { useReducedMotion } from '../lib/motion';

let lenis: Lenis | null = null;

/** Pause page scrolling while a full-screen overlay is open. */
export const setScrollLocked = (locked: boolean) => {
  if (locked) lenis?.stop();
  else lenis?.start();
};

export const scrollToY = (y: number) => {
  if (lenis) lenis.scrollTo(y, { duration: 1.6 });
  else window.scrollTo(0, y);
};

const jumpTo = (y: number) => {
  if (lenis) {
    lenis.resize(); // a page that just appeared is taller than Lenis remembers
    lenis.scrollTo(y, { immediate: true, force: true });
  } else window.scrollTo(0, y);
};

const SmoothScroll = () => {
  const { pathname: address, hash, key } = useLocation();
  const { lang, path: pathname } = splitPath(address);
  const lastLang = useRef(lang);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.1 });
    lenis = instance;
    return () => {
      instance.destroy();
      lenis = null;
    };
  }, [reduced]);

  useEffect(() => {
    // Same page in another language: stay where the reader is
    if (lastLang.current !== lang) {
      lastLang.current = lang;
      return;
    }
    if (!hash) {
      jumpTo(0);
      return;
    }
    // Links like /distributors#distributor: glide if it is on this page, otherwise wait for the new page.
    const find = () => document.querySelector(`[data-page="${pathname}"] ${hash}`);
    const topOf = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const here = find();
    if (here) {
      scrollToY(topOf(here));
      return;
    }
    jumpTo(0);
    // Keep it lined up for a moment while fonts and images settle, unless the visitor starts scrolling.
    let tries = 0;
    let found = 0;
    const stop = () => window.clearInterval(timer);
    const timer = window.setInterval(() => {
      const el = find();
      if (el) {
        found++;
        jumpTo(topOf(el));
      }
      if (found > 12 || ++tries > 100) stop();
    }, 80);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    return () => {
      stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
    };
  }, [pathname, lang, hash, key]);

  return null;
};

export default SmoothScroll;
