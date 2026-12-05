import { useState } from 'react'
import { CgMenuHotdog, CgClose } from "react-icons/cg";

const RESUME_URL = "https://drive.google.com/file/d/1SFCVshQg3Ka2pdNotV18OewfQm-0U1nz/view?usp=sharing";

const Navbar = () => {
  const [showNav, setShowNav] = useState(false)
  return (
    <div className='h-28 bg-background flex justify-around'>
      <div className='mt-11'>
        <a href='#' className='text-2xl font-bold text-yellow tracking-wide'>Aryan Dwivedi</a>
      </div>
      <div className='md:hidden mt-12'>
        {
          showNav ? (
            <CgClose className='text-white text-2xl cursor-pointer block' size={32} onClick={() => setShowNav(!showNav)} />
          ) : (
            <CgMenuHotdog className='text-white text-2xl cursor-pointer block' size={32} onClick={() => setShowNav(!showNav)} />
          )
        }
      </div>
      <div className={`${showNav ? 'block' : 'hidden'} md:hidden bg-shadowBg z-10 absolute top-24 w-full `}>
        <div className='flex flex-col justify-center items-center sm:items-stretch sm:justify-start'>
          <div className='flex flex-col sm:flex-row justify-center items-center'>
            <span className='text-whitenew font-sans font-normal text-lg m-6'>
              <a className='cursor-pointer hover:text-gray-400' href='#about'>About</a>
            </span>
            <span className='text-whitenew font-sans font-normal text-lg m-6'>
              <a className='cursor-pointer hover:text-gray-400' href='#portfolio'>Portfolio</a>
            </span>
            <span className='text-whitenew font-sans font-normal text-lg m-6'>
              <a className='cursor-pointer hover:text-gray-400' href='#contact'>Contact</a>
            </span>
            <span className='text-whitenew font-sans font-normal text-lg m-6'>
              <a className='cursor-pointer hover:text-gray-400' href={RESUME_URL} target='_blank' rel='noopener noreferrer'>Resume</a>
            </span>
          </div>
        </div>
      </div>
      <div className='mt-12 ml-16 hidden md:block'>
        <span className='text-whitenew font-sans font-normal text-lg m-6'>
          <a className='cursor-pointer hover:text-gray-400' href='#about'>About</a>
        </span>
        <span className='text-whitenew font-sans font-normal text-lg m-6'>
          <a className='cursor-pointer hover:text-gray-400' href='#portfolio'>Portfolio</a>
        </span>
        <span className='text-whitenew font-sans font-normal text-lg m-6'>
          <a className='cursor-pointer hover:text-gray-400' href='#contact'>Contact</a>
        </span>
        <span className='text-whitenew font-sans font-normal text-lg m-6'>
          <a className='cursor-pointer hover:text-gray-400' href={RESUME_URL} target='_blank' rel='noopener noreferrer'>Resume</a>
        </span>
      </div>
    </div>
  )
}

export default Navbar
