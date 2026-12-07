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
            href: 'mailto: amandamklenk3@gmail.com',
            alt: 'Gmail icon'
        },
        {
            name: 'LinkedIn-icon',
            src: linkedinIconImg,
            href: 'https://www.linkedin.com/in/amanda-klenk/',
            alt: 'LinkedIn icon'
        },
        {
            name: 'GitHub-icon',
            src: githubIconImg,
            href: 'https://github.com/amklenk',
            alt: 'GitHub icon'
        },
        {
            name: 'FCC-icon',
            src: fCCIconImg,
            href: 'https://www.freecodecamp.org/mklenk3',
            alt: 'freeCodeCamp icon'
        }
    ]
    return(
        <footer className='contact-links d-flex flex-column align-items-center' id='footer'>
            <div>
            {icons.map((icon) => (
               <a key={icon.name} href={icon.href} target="_blank" rel="noopener noreferrer" className="btn contact-details ms-3">
                <img id={icon.name} src={icon.src} alt={icon.alt}/>
            </a> 
            ))}
            </div>
            <div className='mb-3 text-center'>
                <h5 className="footer-name row">AMANDA KLENK</h5>
                &copy; 2022
            </div>
        </footer>
    )
}

export default Footer;