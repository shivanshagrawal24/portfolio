import React from 'react'

const Footer = ({dark}) => {
    return (
        <>
            
                <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'}flex flex-col items-center gap-3 py-6 px-4 text-center justify-center `}>
                    <p className='font-extralight'>copyright © 2026 Shivansh Agrawal.All Right Reserved</p>
                </div>
           
        </>
    )
}

export default Footer
