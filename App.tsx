import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import { LanguageProvider, type Words } from './context/LanguageContext';

import AnimatedRoutes from './components/AnimatedRoutes';

/** Everything around the page. The build uses it too, to write each page as plain HTML (entry-server.tsx). */
export const Shell: React.FC<{ children: React.ReactNode; words?: Words }> = ({ children, words }) => (
    <LanguageProvider words={words}>
        <SmoothScroll />
        <div className="app min-h-screen flex flex-col overflow-x-clip">
            <Navbar />
            <main className="grow relative min-h-svh">{children}</main>
            <Footer />
        </div>
    </LanguageProvider>
);

const App: React.FC = () => (
    <Router>
        <Shell><AnimatedRoutes /></Shell>
    </Router>
);

export default App;
