import React from 'react';
import emailIconImg from '../../assets/icons/email-icon.png';
import linkedinIconImg from '../../assets/icons/linkedin-icon.png';
import githubIconImg from '../../assets/icons/github-icon.png';
import fCCIconImg from '../../assets/icons/fCC-icon.png';

// function to render the Footer component
function Footer(){
    // object that contains the information for each icon to map and render
    const icons = [
        {
            name: 'Gmail-icon',
            src: emailIconImg,
            href: 'mailto:amandamklenk3@gmail.com',
            alt: 'Email Amanda'
        },
        {
            name: 'LinkedIn-icon',
            src: linkedinIconImg,
            href: 'https://www.linkedin.com/in/amanda-klenk/',
            alt: 'LinkedIn profile'
        },
        {
            name: 'GitHub-icon',
            src: githubIconImg,
            href: 'https://github.com/amklenk',
            alt: 'GitHub profile'
        },
        {
            name: 'FCC-icon',
            src: fCCIconImg,
            href: 'https://www.freecodecamp.org/mklenk3',
            alt: 'freeCodeCamp profile'
        }
    ]
    return(
        <footer className='mt-auto flex flex-col items-center gap-3 bg-brand-slate-dark px-4 py-6 text-white'>
            {/* the image alt text names each link, e.g. 'GitHub profile' */}
            <ul className='flex flex-wrap justify-center gap-4'>
            {icons.map((icon) => {
                const isEmail = icon.href.startsWith('mailto:');
                return (
                    <li key={icon.name}>
                        <a
                            href={icon.href}
                            // email links open the mail app, so they don't need a new tab
                            {...(isEmail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                            className='block rounded-full transition-shadow hover:shadow-glow focus-visible:outline-brand-orange'
                        >
                            <img src={icon.src} alt={isEmail ? icon.alt : `${icon.alt} (opens in a new tab)`} className='size-10 sm:size-12' />
                        </a>
                    </li>
                );
            })}
            </ul>
            <p className='text-lg tracking-wide uppercase'>Amanda Klenk</p>
            <p>&copy; {new Date().getFullYear()}</p>
        </footer>
    )
}

export default Footer;