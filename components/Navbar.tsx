import React, { memo, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { setScrollLocked } from './SmoothScroll';
import { useT } from '../context/LanguageContext';
import { EMAIL, PHONE, PHONE_LINK } from '../lib/contact';
import LanguageSwitch from './LanguageSwitch';
import Link from './LangLink';
import { splitPath } from '../lib/lang';
import mark from '../assets/sunstar-mark.webp';

const Navbar: React.FC = () => {
  const { nav } = useT();
  const links = [
    { name: nav.home, to: '/' },
    { name: nav.about, to: '/about' },
    { name: nav.contact, to: '/contact' },
  ];
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = splitPath(useLocation().pathname).path;

  // Step out of the way while reading down, come back on the way up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) < 6) return;
      setHidden(y > lastY.current && y > 160);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      setScrollLocked(false);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = (to: string) => (pathname === to ? 'page' : undefined);

  return (
    <>
      <header className={`nav ${hidden && !open ? 'nav-hidden' : ''}`}>
        <Link to="/" className="nav-logo" aria-label={`Sunstar, ${nav.home}`}>
          <img src={mark} alt="Sunstar" width="360" height="285" />
        </Link>
        <nav className="nav-links" aria-label={nav.main}>
          {links.map((l) => <Link key={l.to} to={l.to} aria-current={current(l.to)}>{l.name}</Link>)}
        </nav>
        <div className="nav-actions">
          <LanguageSwitch short />
          <button ref={toggleRef} type="button" className={`nav-round nav-toggle ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? nav.close : nav.open}>
            <i /><i />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`menu ${open ? 'menu-open' : ''}`} inert={!open}>
        <nav aria-label={nav.main}>
          {links.map((l, i) => (
            <Link key={l.to} to={l.to} aria-current={current(l.to)} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${0.15 + i * 0.06}s` : '0s' }}>{l.name}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <Link to="/distributors" className="btn btn-ink" onClick={() => setOpen(false)}>{nav.distributor}</Link>
          <p><a href={PHONE_LINK}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
      </div>
    </>
  );
};

export default memo(Navbar);
