import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Footer from './components/Footer';

// the tabs, in nav order, and the component each one shows
const pages = {
  'About Me': About,
  Portfolio: Portfolio,
  Skills: Skills,
  Contact: Contact,
  Resume: Resume,
};

// function that renders the application in main.jsx and then in index.html
function App() {
  const [currentPage, setCurrentPage] = useState('About Me');
  const isFirstRender = useRef(true);

  // when the tab changes: update the browser tab title, return to the top,
  // and move focus to the new page's main heading so screen readers announce it
  useEffect(() => {
    document.title = `${currentPage} | Amanda Klenk`;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    document.querySelector('[data-page-heading]')?.focus({ preventScroll: true });
  }, [currentPage]);

  const CurrentPage = pages[currentPage];

  return (
    <div className='flex min-h-screen flex-col'>
      <a
        href='#main'
        className='sr-only z-10000 rounded bg-white px-4 py-2 font-medium text-brand-navy focus:not-sr-only focus:fixed focus:top-2 focus:left-2'
      >
        Skip to main content
      </a>
      <Header pages={Object.keys(pages)} currentPage={currentPage} handlePageChange={setCurrentPage} />
      <main id='main' tabIndex={-1} className='flex-1 focus:outline-none'>
        <CurrentPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
