import React, { useState } from 'react';
import portfolioPicture from '../../assets/portfolio-pic.jpg';
import Section from '../Section';

const linkStyles = 'font-bold text-brand-orange-text underline underline-offset-2 hover:text-brand-slate';

// remembers the visitor's pause choice, so the waves stay paused after switching tabs or reloading
const PAUSE_KEY = 'waves-paused';
function readPaused() {
  try {
    return localStorage.getItem(PAUSE_KEY) === 'true';
  } catch {
    return false; // storage can be blocked (e.g. some private browsing modes)
  }
}

// animated waves from the original HTML portfolio; purely decorative
function Waves({ paused }) {
  return (
    <svg
      aria-hidden='true'
      focusable='false'
      className='block h-24 w-full sm:h-36'
      viewBox='0 24 150 28'
      preserveAspectRatio='none'
    >
      <defs>
        <path id='gentle-wave' d='M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z' />
      </defs>
      <g className={paused ? 'waves paused' : 'waves'}>
        <use href='#gentle-wave' x='50' y='0' className='fill-wave-1' />
        <use href='#gentle-wave' x='50' y='3' className='fill-wave-2' />
        <use href='#gentle-wave' x='50' y='6' className='fill-wave-3' />
      </g>
    </svg>
  );
}

// function for rendering the About component
function About() {
  const [paused, setPaused] = useState(readPaused);

  function togglePaused() {
    const next = !paused;
    setPaused(next);
    try {
      localStorage.setItem(PAUSE_KEY, String(next));
    } catch {
      // not saved, but the toggle still works for this visit
    }
  }

  return (
    <>
      <div className='relative bg-brand-slate text-white'>
        <div className='mx-auto max-w-6xl px-4 pt-16 pb-6 text-center sm:pt-24'>
          <h1 tabIndex={-1} data-page-heading className='text-4xl font-medium focus:outline-none sm:text-6xl'>
            Hi, I'm <span className='text-brand-orange'>Amanda Klenk</span>.
          </h1>
          <p className='mt-4 text-xl text-brand-sky sm:text-2xl'>Full-Stack Engineer</p>
        </div>
        <Waves paused={paused} />
        {/* hidden when the visitor's device already asks for reduced motion, since the waves are still then */}
        <button
          type='button'
          onClick={togglePaused}
          className='absolute right-3 bottom-3 flex cursor-pointer items-center gap-2 rounded bg-brand-slate-dark px-3 py-1.5 text-sm text-white hover:bg-white hover:text-brand-slate-dark focus-visible:outline-brand-orange motion-reduce:hidden'
        >
          <span aria-hidden='true'>{paused ? '▶' : '❚❚'}</span>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      </div>

      <Section title='About' headingLevel={2}>
        <div className='flex flex-col items-center gap-8 md:flex-row'>
          <img
            src={portfolioPicture}
            alt='Amanda Klenk'
            className='size-48 shrink-0 rounded-full object-cover shadow-lg sm:size-64'
          />
          <div className='flex flex-col gap-4 text-center text-lg leading-relaxed md:text-left'>
            <p>
              I'm a full-stack engineer with four years of experience building client-facing features for an
              educational platform at Aperian. I work across React, Tailwind CSS, JavaScript, Node.js, and MySQL,
              and I've built microservices, Auth0 authentication with multi-factor login, and AWS data pipelines.
              I use agentic coding workflows to move faster, with careful verification at every step.
            </p>
            <p>
              Before engineering, I spent a decade in education as a teacher and curriculum writer. That background
              shapes how I work today: mentoring other developers, explaining technical decisions clearly, and
              collaborating across teams and time zones. I care about building web experiences that are reliable,
              responsive, and accessible to everyone.
            </p>
            <p>
              Want to see more? Follow{' '}
              <a href='https://github.com/amklenk' target='_blank' rel='noopener noreferrer' className={linkStyles}>
                amklenk<span className='sr-only'> (opens in a new tab)</span>
              </a>{' '}
              on GitHub. Questions? Email me at{' '}
              <a href='mailto:amandamklenk3@gmail.com' className={linkStyles}>
                amandamklenk3@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

export default About;
