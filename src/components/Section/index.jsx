import React from 'react';

// Shared layout for each tab, based on the original HTML portfolio:
// the title sits on the left with an orange divider; on small screens
// the title moves above the content and the divider runs underneath it.
//
// headingLevel: use 1 when this title is the main heading of the page,
// and 2 when something above it (like the About hero) already has the h1.
function Section({ title, headingLevel = 1, children }) {
  const Heading = `h${headingLevel}`;

  return (
    <section
      aria-labelledby={`${title.toLowerCase()}-heading`}
      className='mx-auto my-10 flex w-full max-w-6xl flex-col px-4 sm:flex-row sm:px-6'
    >
      <div className='mb-6 border-b-2 border-brand-orange pb-2 sm:mb-0 sm:w-40 sm:shrink-0 sm:border-r-2 sm:border-b-0 sm:pr-6 sm:pb-0'>
        <Heading
          id={`${title.toLowerCase()}-heading`}
          // lets the app move keyboard and screen-reader focus here when the tab changes
          tabIndex={-1}
          className='text-3xl font-medium focus:outline-none sm:sticky sm:top-28 sm:text-right'
          {...(headingLevel === 1 ? { 'data-page-heading': true } : {})}
        >
          {title}
        </Heading>
      </div>
      <div className='min-w-0 flex-1 sm:pl-8'>{children}</div>
    </section>
  );
}

export default Section;
