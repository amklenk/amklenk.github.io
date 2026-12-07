import React from 'react';
import Section from '../Section';

// the PDF lives in public/resume.pdf; BASE_URL is the site path from vite.config.js ("/" at amklenk.github.io)
// to update the resume, replace public/resume.pdf with the new file (keep the same name)
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

// function to render the Resume component
function Resume() {
    return(
        <Section title='Resume'>
            {/* <div className='row d-flex justify-content-center'>
                <div className='col-6'>
                    <h3>Front-End Skills</h3>
                    <ul>
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>Accessible & Responsive Design</li>
                        <li>JavaScript</li>
                        <li>JQuery</li>
                        <li>Tailwind</li>
                        <li>Git</li>
                        <li>React</li>
                    </ul>
                </div>
                <div className='col-6'>
                    <h3>Back-End Skills</h3>
                    <ul>
                        <li>Node.js</li>
                        <li>Express.js</li>
                        <li>Inquirer.js</li>
                        <li>MySQL</li>
                        <li>Sequelize</li>
                        <li>MongoDB</li>
                        <li>Mongoose</li>
                    </ul>
                </div>
            </div> */}
            <p className='mb-4 text-lg'>Want to work with me?</p>
            <a
                href={resumeUrl}
                download='Amanda-Klenk-Resume.pdf'
                className='mb-6 inline-block rounded bg-brand-slate px-6 py-2 font-bold text-white transition-colors hover:bg-brand-slate-dark hover:text-brand-orange'
            >
                Download My Resume<span className='sr-only'> (PDF)</span>
            </a>
            {/* shows the PDF inline; browsers that can't display PDFs (e.g. many phones) get a link instead */}
            <object
                data={resumeUrl}
                type='application/pdf'
                aria-label='Amanda Klenk resume'
                className='h-125 w-full rounded border-2 border-brand-sky sm:h-225'
            >
                <p className='p-4'>
                    Your browser can't show the resume here.{' '}
                    <a href={resumeUrl} target='_blank' rel='noopener noreferrer' className='font-bold text-brand-orange-text underline'>
                        Open the resume PDF<span className='sr-only'> (opens in a new tab)</span>
                    </a>
                    .
                </p>
            </object>
        </Section>
    )
}

export default Resume;
