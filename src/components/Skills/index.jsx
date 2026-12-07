import React from 'react';
import Section from '../Section';
import jsImg from '../../assets/skill-icons/js.png';
import reactImg from '../../assets/skill-icons/react.png';
import nodeImg from '../../assets/skill-icons/node.png';
import mysqlImg from '../../assets/skill-icons/mysql.png';
import awsImg from '../../assets/skill-icons/aws.png';
import auth0Img from '../../assets/skill-icons/auth0.png';
import tailwindImg from '../../assets/skill-icons/tailwind.png';
import gitImg from '../../assets/skill-icons/git.png';
import htmlImg from '../../assets/skill-icons/html.png';
import cssImg from '../../assets/skill-icons/css.png';
import graphImg from '../../assets/skill-icons/graph.png';

// function to render the Skills component
function Skills(){
    // skills grouped by importance for a full-stack engineer role.
    // detail: one short line of context, taken from the resume (optional)
    // a skill without src shows a </> placeholder. To add an icon:
    // 1. save the image in src/assets/skill-icons/ (orange #f28c28 on a transparent background matches the others)
    // 2. import it at the top, e.g. import agenticImg from '../../assets/skill-icons/agentic.png';
    // 3. add it to the skill as src: agenticImg
    const groups = [
        {
            title: 'Core stack',
            skills: [
                { name: 'JavaScript', src: jsImg, detail: 'Daily across 5 production repositories' },
                { name: 'React', src: reactImg, detail: 'Client-facing features for an education platform' },
                { name: 'Node', src: nodeImg, detail: 'Node.js and Express APIs and microservices' },
                { name: 'MySQL', src: mysqlImg, detail: 'Complex queries in production' },
            ],
        },
        {
            title: 'Production experience',
            skills: [
                { name: 'AWS', src: awsImg, detail: 'SQS pipelines, ECS and Terraform deployments' },
                { name: 'Auth0', src: auth0Img, detail: 'Universal Login, custom flows, and MFA' },
                { name: 'Agentic Coding', detail: 'Faster refactors with rigorous verification' },
                { name: 'Tailwind', src: tailwindImg, detail: "Used to build this site's design" },
            ],
        },
        {
            title: 'Fundamentals',
            skills: [
                { name: 'Git', src: gitImg },
                { name: 'HTML', src: htmlImg },
                { name: 'CSS', src: cssImg },
                { name: 'Microsoft Graph', src: graphImg },
            ],
        },
    ];

    return(
        <Section title='Skills'>
            <div className='flex flex-col gap-8'>
            {groups.map((group) => {
                const headingId = `skills-${group.title.toLowerCase().replace(/ /g, '-')}`;
                return (
                    // each group is its own labelled section, so screen readers can jump between them
                    <section key={group.title} aria-labelledby={headingId}>
                        <h2 id={headingId} className='mb-3 text-sm font-bold tracking-wider text-brand-slate uppercase'>
                            {group.title}
                        </h2>
                        {/* the visible name labels each icon, so the images are marked decorative (alt='') */}
                        <ul className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'>
                        {group.skills.map((skill) => (
                            <li key={skill.name} className='flex flex-col items-center gap-3 rounded-lg bg-brand-slate-dark p-4 text-center text-white shadow-md'>
                                {skill.src ? (
                                    <img src={skill.src} alt='' className='h-16 w-auto max-w-4/5 object-contain sm:h-20' />
                                ) : (
                                    // placeholder until an icon is added: same size, so the tiles stay lined up
                                    <span aria-hidden='true' className='flex h-16 items-center text-4xl font-bold text-brand-orange sm:h-20'>
                                        {'</>'}
                                    </span>
                                )}
                                <span className='text-lg'>{skill.name}</span>
                                {skill.detail && (
                                    <span className='text-sm leading-snug text-brand-sky'>{skill.detail}</span>
                                )}
                            </li>
                        ))}
                        </ul>
                    </section>
                );
            })}
            </div>
        </Section>
    )
}

export default Skills;
