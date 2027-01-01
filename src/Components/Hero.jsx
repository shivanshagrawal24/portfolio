import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import Hero_banner from '/src/assets/Hero_banner.png'

const Hero = ({ dark }) => {
    return (
        <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'} flex flex-col md:flex-row gap-6 justify-center items-center md:gap-6 h-full md:h-120 `}>
            <div className='flex justify-center items-center rounded-full overflow-hidden w-80 h-80'>
                <img className='w-full h-full object-cover' src={Hero_banner} alt="Hi" />
            </div>
            <div className='flex flex-col justify-center items-center '>
                <p className=' md:leading-10'>Hello,I'm</p>
                <h3 className='text-3xl font-extrabold leading-10'>Shivansh Agrawal</h3>
                <p className='text-2xl mb-3 leading-10'>Frontend Developer</p>
                <div className=' flex gap-3'>
                    <a
                        href='/Resumeshiv.pdf'
                        download='Resumeshiv.pdf'
                        className={`cursor-pointer rounded-3xl border-2 p-3 leading-4 ${dark
                            ? 'bg-gray-700 text-white hover:bg-zinc-100 hover:text-black'
                            : 'bg-zinc-100 text-black hover:bg-gray-700 hover:text-white'}`}
                    >
                        Download CV
                    </a>
                    <button className='hover:bg-zinc-100 hover:text-black border-2 cursor-pointer rounded-3xl bg-gray-700 text-white p-3 leading-4 active:scale-95'>Contact Info</button>

                </div>
                <div className='flex justify-center gap-5 w-full mt-2'>
                    <a target='_blank' href='https://www.linkedin.com/in/shivansh-agrawal-a183b6221/'>
                        <img className='w-6 h-6 objext-cover rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBvQjbLAmwjink00Ll5Jiq1tTRhFLexZ6ad6M5GHOE9A&s=10" alt="LinkedIn" />
                    </a>
                    <a target='_blank' href='https://github.com/shivanshagrawal24'>
                        <img className='w-6 h-6 objext-cover rounded-full' src="https://cdn-icons-png.flaticon.com/512/5968/5968866.png" alt="Github" />
                    </a>
                </div>

            </div>



        </div>
    )
}

export default Hero
