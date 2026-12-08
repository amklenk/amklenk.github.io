import React from 'react';
import Section from '../Section';
import carbonFootstepsImg from '../../assets/project-images/carbon-footsteps.png';
import bugBashImg from '../../assets/project-images/bug-bash.png';
import techBlogImg from '../../assets/project-images/tech-blog.png';
import noteTakerImg from '../../assets/project-images/note-taker.png';
import workoutzenImg from '../../assets/project-images/workoutzen.png';
import weathersitescreenshotImg from '../../assets/project-images/weathersitescreenshot.png';
import quizImg from '../../assets/project-images/quiz.png';

// function that renders the Portfolio component
function Portfolio() {
  // object that contains the information for each project card
const projects =[
    {
      name: 'Carbon Footsteps',
      src: carbonFootstepsImg,
      description: "An application for an enviromentally-conscious user who wants to calculate their carbon footprint and learn more about how to offset it in order to positively impact the world's climate.",
      gitHub: 'https://github.com/nmsiegel1/carbon-footprint',
      liveSite: 'https://carbon-footprint-2-26679c49665c.herokuapp.com/'

    },
    {
        name: 'Bug Bash',
        src: bugBashImg,
        description: 'An application that creates a community for new developers to share and fix their coding bugs.',
        gitHub: 'https://github.com/amklenk/New-Dev-Forum',
        liveSite: 'https://limitless-lowlands-09863.herokuapp.com/'
    },
    {
        name: 'Tech Blog',
        src: techBlogImg,
        description: 'An application that creates a blog site for a developer so that they can publish articles, blog posts, and their thoughts and opinions via comments',
        gitHub: 'https://github.com/amklenk/Tech-Blog',
        liveSite: 'https://desolate-temple-87705.herokuapp.com/'
    },
    {
        name: 'Note Taker',
        src: noteTakerImg,
        description: 'An application that helps a small business owner to write and save their notes to organize and keep track of their thoughts and tasks.',
        gitHub: 'https://github.com/amklenk/Note-Taker',
        liveSite: 'https://morning-escarpment-45926.herokuapp.com/'
    },
    {
        name: 'Workout Zen',
        src: workoutzenImg,
        description: 'An application to help someone learn how to exercise in a low-stress environment.',
        gitHub: 'https://github.com/amklenk/Workout-Zen',
        liveSite: 'https://amklenk.github.io/Workout-Zen/'
    },
    {
        name: 'Weather Dashboard',
        src: weathersitescreenshotImg,
        description: 'An application to help a traveler find the current weather and five-day forecast wherever they go',
        gitHub: 'https://github.com/amklenk/Weather-Dashboard',
        liveSite: 'https://amklenk.github.io/Weather-Dashboard/'
    },
    {
        name: 'Code Quiz',
        src: quizImg,
        description: 'An application to help a novice coder learn more about DOM manipulation.',
        gitHub: 'https://github.com/amklenk/Code-Quiz',
        liveSite: 'https://amklenk.github.io/Code-Quiz/'
    }
];

  const buttonStyles =
    'inline-block rounded bg-brand-slate px-4 py-2 font-bold text-white transition-colors hover:bg-brand-slate-dark hover:text-brand-orange';

  return (
    <Section title='Portfolio'>
      <ul className='grid gap-8 md:grid-cols-2'>
      {projects.map((project) => (
        <li key={project.name} className='flex flex-col overflow-hidden rounded-lg border-2 border-brand-sky shadow-md'>
          <img src={project.src} alt={`Screenshot of the ${project.name} app`} className='aspect-video w-full object-cover object-top' />
          <div className='flex flex-1 flex-col gap-2 bg-brand-sky p-4 text-brand-navy'>
            <h2 className='text-xl font-bold'>{project.name}</h2>
            <p className='flex-1'>{project.description}</p>
            <div className='mt-2 flex flex-wrap gap-2'>
              {/* the hidden text tells screen-reader users which project each link is for */}
              <a href={project.gitHub} target='_blank' rel='noopener noreferrer' className={buttonStyles}>
                GitHub<span className='sr-only'> repository for {project.name} (opens in a new tab)</span>
              </a>
              {/* projects without a working deployed site can leave liveSite out */}
              {project.liveSite && (
                <a href={project.liveSite} target='_blank' rel='noopener noreferrer' className={buttonStyles}>
                  Live Site<span className='sr-only'> for {project.name} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </li>
      ))}
      </ul>
    </Section>
  );
}

export default Portfolio;
