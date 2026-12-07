import React from 'react';
import htmlImg from '../../assets/skill-icons/html.png';
import cssImg from '../../assets/skill-icons/css.png';
import bootstrapImg from '../../assets/skill-icons/bootstrap.png';
import tailwindImg from '../../assets/skill-icons/tailwind.png';
import gitImg from '../../assets/skill-icons/git.png';
import jsImg from '../../assets/skill-icons/js.png';
import nodeImg from '../../assets/skill-icons/node.png';
import mysqlImg from '../../assets/skill-icons/mysql.png';
import sequelizeImg from '../../assets/skill-icons/sequelize.png';
import mongoImg from '../../assets/skill-icons/mongo.png';
import mongooseImg from '../../assets/skill-icons/mongoose.png';
import reactImg from '../../assets/skill-icons/react.png';

// funciton to render the Skills component
function Skills(){
    // icons object will all of the skills icons
    const icons = [
        {
        name: "HTML",
        src: htmlImg
         },
         {
            name: 'CSS',
            src: cssImg
         },
         {
            name: 'Bootstrap',
            src: bootstrapImg
         },
         {
            name: 'Tailwind',
            src: tailwindImg
         },
         {
            name: 'Git',
            src: gitImg
         },
         {
            name: 'JavaScript',
            src: jsImg
         },
         {
            name: 'Node',
            src: nodeImg
         },
         {
            name: 'MySQL',
            src: mysqlImg
         },
         {
            name: 'Sequelize',
            src: sequelizeImg
         },
         {
            name: 'MongoDB',
            src: mongoImg
         },
         {
            name: 'Mongoose',
            src: mongooseImg
         },
         {
            name: 'React',
            src: reactImg
         }
    ];

    return(
        <section className='mt-5 ms-5'>
            <h2 id='skills-title' className='vw-100 mb-5'>Here's what I know.</h2>
            <div className='d-flex flex-wrap justify-content-center'>
            {icons.map((icon)=> (
                <div key={icon.name}>
                    <h3 className='icon-title'>{icon.name}</h3>
                    <img src={icon.src} alt={icon.name} className='skill-icon mx-5 mb-5' id={icon.name}></img>
                </div>
            ))}
            </div>
        </section>
    )

}

export default Skills;