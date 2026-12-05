import java from '../assets/Java.png';
import spring from '../assets/spring.png';
import js from '../assets/js.png';
import reactLogo from '../assets/react.png';
// import mysql from '../assets/mysql.png';
// import git from '../assets/git.png';
import python from '../assets/python.png';
import rag from '../assets/rag.svg';
// import llm from '../assets/llm.svg';
import n8n from '../assets/n8n.svg';
import fastapi from '../assets/fastapi.svg';
import nodejs from '../assets/nodejs.svg';
import nextjs from '../assets/nextjs.svg';
import typescript from '../assets/typescript.svg';
import aws from '../assets/aws.svg';
import terraform from '../assets/terraform.svg';
import supabase from '../assets/supabase.svg';
// import mongodb from '../assets/mongodb.svg';
// import sentry from '../assets/sentry.svg';
import cloudflare from '../assets/cloudflare.svg';

const skills = [
  { name: 'Next.js', image: nextjs },
  { name: 'TypeScript', image: typescript },
  { name: 'React', image: reactLogo },
  { name: 'Node.js', image: nodejs },
  { name: 'Python', image: python },
  { name: 'FastAPI', image: fastapi },
  { name: 'Java', image: java },
  { name: 'Spring Boot', image: spring },
  { name: 'RAG', image: rag },
  // { name: 'LLM', image: llm },
  { name: 'n8n', image: n8n },
  { name: 'AWS', image: aws },
  { name: 'Terraform', image: terraform },
  { name: 'Supabase', image: supabase },
  // { name: 'MongoDB', image: mongodb },
  // { name: 'MySQL', image: mysql },
  // { name: 'Sentry', image: sentry },
  { name: 'Cloudflare', image: cloudflare },
  { name: 'JavaScript', image: js },
  // { name: 'Git', image: git },
];

const SkillCard = () => {
  return (
    <>
      <div className='m-12'>
        <div><center><h2 className='text-whitenew font-normal text-3xl md:text-6xl '>Skills</h2></center></div>
        <div className='h-[100%] bg-background flex items-center justify-center mt-12'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8'>
            {skills.map((skill, index) => (
              <div key={index} className='bg-shadowBg rounded-xl flex flex-col hover:bg-yellow justify-center items-center p-6 md:h-64 w-full md:w-64 mx-auto'>
                <img className='h-16 w-16 md:h-24 md:w-24 object-contain' src={skill.image} alt={skill.name} />
                <h3 className='text-lg md:text-3xl font-normal text-whitenew mt-2 text-center'>{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SkillCard;
