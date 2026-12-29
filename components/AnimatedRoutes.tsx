import React, { Suspense, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Loader from './Loader';
import { playIntro } from '../lib/intro';
import { splitPath } from '../lib/lang';

type Load = () => Promise<{ default: React.ComponentType }>;
const preloads: Record<string, Load> = {};

/** A page that downloads on its own. Once downloaded it shows at once; plain React.lazy would still flash the loader. */
const lazyPage = (path: string, load: Load) => {
    let ready: React.ComponentType | null = null;
    const fetchPage: Load = () => load().then((m) => { ready = m.default; return m; });
    const Lazy = React.lazy(fetchPage);
    preloads[path] = fetchPage;
    return () => {
        const [Page] = useState<React.ComponentType>(() => ready ?? Lazy);
        return <Page />;
    };
};

const Home = lazyPage('/', () => import('../pages/Home'));
const About = lazyPage('/about', () => import('../pages/About'));
const Contact = lazyPage('/contact', () => import('../pages/Contact'));
const Flavour = lazyPage('/flavours', () => import('../pages/Flavour'));
const Distributors = lazyPage('/distributors', () => import('../pages/Distributors'));
const NotFound = lazyPage('/404', () => import('../pages/NotFound'));
const PrivacyPolicy = lazyPage('/privacy-policy', () => import('../pages/PrivacyPolicy'));
const TermsOfService = lazyPage('/terms-of-service', () => import('../pages/TermsOfService'));

const pageVariants = {
  initial: { opacity: 0, y: 15, scale: 0.99 },
  in: { opacity: 1, y: 0, scale: 1 },
  out: { opacity: 0, y: -15, scale: 0.99 }
};

const springTransition = {
  type: "spring",
  stiffness: 120,
  damping: 20,
  mass: 1,
};

const AnimatedPage = ({ children, path }: { children: React.ReactNode; path?: string }) => (
    <motion.div 
        data-page={path}
        initial="initial" 
        animate="in" 
        exit="out" 
        variants={pageVariants} 
        transition={springTransition} 
        className="w-full h-full"
    >
        {children}
    </motion.div>
);

const AnimatedRoutes: React.FC = () => {
    const address = useLocation();
    // Routes are written once; the language in front (/si, /ta) is taken off first
    const location = { ...address, pathname: splitPath(address.pathname).path };
    const [open, setOpen] = useState(false);

    // The first page waits behind the pouring soda, so its own opening is seen from the start.
    useEffect(() => {
        let current = true;
        const { path } = splitPath(window.location.pathname);
        const page = preloads[path.startsWith('/flavours/') ? '/flavours' : path] ?? preloads['/404'];
        playIntro(page()).then(() => current && setOpen(true));
        return () => { current = false; };
    }, []);

    // Fetch the other pages quietly once this one is up, so moving between them never waits.
    useEffect(() => {
        const timer = window.setTimeout(() => {
            Object.values(preloads).forEach((page) => page().catch(() => { /* tried again on click */ }));
        }, 4000);
        return () => window.clearTimeout(timer);
    }, []);

    if (!open) return null;

    // The loader must stay outside the fading page wrapper: inside it, it is see-through and has no height.
    return (
        <Suspense fallback={<Loader />}>
        <AnimatePresence mode="wait">
            {/* @ts-expect-error React Router types incorrectly exclude key sometimes */}
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<AnimatedPage path="/"><Home /></AnimatedPage>} />
                <Route path="/about" element={<AnimatedPage><About /></AnimatedPage>} />
                <Route path="/contact" element={<AnimatedPage path="/contact"><Contact /></AnimatedPage>} />
                <Route path="/flavours/:id" element={<AnimatedPage path={location.pathname}><Flavour /></AnimatedPage>} />
                <Route path="/distributors" element={<AnimatedPage path="/distributors"><Distributors /></AnimatedPage>} />
                <Route path="*" element={<AnimatedPage><NotFound /></AnimatedPage>} />
                <Route path="/privacy-policy" element={<AnimatedPage><PrivacyPolicy /></AnimatedPage>} />
                <Route path="/terms-of-service" element={<AnimatedPage><TermsOfService /></AnimatedPage>} />
            </Routes>
        </AnimatePresence>
        </Suspense>
    );
};

export default AnimatedRoutes;
