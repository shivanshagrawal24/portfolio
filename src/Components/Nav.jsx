import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Nav = ({ dark }) => {
    const [hamburger, setHamburger] = useState(false)

    return (
        <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'} m-3 md:m-5 rounded-3xl md:rounded-full flex flex-col md:flex-row justify-between md:items-center px-6 md:px-30 py-4 md:py-8`}>
            <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'} flex justify-between items-center `}>
                <Link className='text-2xl font-medium' to='/'>Shivansh</Link>
                <button onClick={() => setHamburger(!hamburger)} className="md:hidden p-2 space-y-1.5">
                    <span className={`block h-0.5 w-6 bg-current transition duration-300 ${hamburger ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`block h-0.5 w-6 bg-current transition duration-300 ${hamburger ? "opacity-0" : ""}`} />
                    <span className={`block h-0.5 w-6 bg-current transition duration-300 ${hamburger ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
            </div>
            <div className={`${hamburger ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-3 mt-4  md:mt-0`} >
                <Link className='hover:border hover:rounded-xl hover:px-1' to='/about' onClick={() => setHamburger(false)} >About</Link>
                <Link className='hover:border hover:rounded-xl hover:px-1' to='/experience' onClick={() => setHamburger(false)}>Experience</Link>
                <Link className='hover:border hover:rounded-xl hover:px-1' to='/projects' onClick={() => setHamburger(false)}>Projects</Link>
                <Link className='hover:border hover:rounded-xl hover:px-1' to='/contact' onClick={() => setHamburger(false)}>Contact</Link>
            </div>
        </div>
    )
}

export default Nav