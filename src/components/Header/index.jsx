import React from 'react';
import Logo from '../../assets/AKLogo.png';

// function that renders the Header component
function Header({ pages, currentPage, handlePageChange }) {
  return (
    <header className='sticky top-0 z-50 flex flex-col items-center justify-between gap-2 bg-brand-slate-dark px-4 py-2 text-white sm:flex-row'>
      <div className='flex items-center gap-3'>
        {/* decorative: the name next to it already says who this is */}
        <img src={Logo} alt='' className='w-10 sm:w-14' />
        <span className='text-xl tracking-wide uppercase'>Amanda Klenk</span>
      </div>
      <nav aria-label='Main'>
        <ul className='flex flex-wrap justify-center gap-1 sm:gap-2'>
          {pages.map((name) => {
            const isCurrent = currentPage === name;
            return (
              <li key={name}>
                {/* buttons, not links: each one swaps the visible tab instead of going to a new URL */}
                <button
                  type='button'
                  onClick={() => handlePageChange(name)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`cursor-pointer rounded px-2 py-1 text-base transition-shadow hover:bg-white hover:text-brand-slate-dark hover:shadow-glow focus-visible:outline-brand-orange sm:text-lg ${
                    isCurrent ? 'border-b-2 border-dotted border-brand-orange' : ''
                  }`}
                >
                  {name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
