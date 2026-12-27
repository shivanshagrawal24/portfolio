import React from 'react'

const Test = () => {
  return (
    <section className='flex flex-col md:flex-row' >
        <div className=' flex flex-col md:flex-row item-center gap-6 md:gap-12 h-120'>
            <div className=' justify-center my-6 md:my-20 md:ml-20 rounded-full overflow-hidden w-60 h-60 shrink-0 md:w-80 md:h-80'>
                <img className='w-full h-full object-cover' src="https://media.licdn.com/dms/image/v2/D4D35AQFxFOGfzvjHqQ/profile-framedphoto-shrink_800_800/profile-framedphoto-shrink_800_800/0/1677856118994?e=1798545600&v=beta&t=ip9XHB82OEaeFjguq2KNJxWwED00_YNMxgBkQtMXYzA" alt="Hi" />
            </div>
            <div className='justify-center items-center '>
                <p className='leading-10'>Hello,I'm</p>
                <h3 className='text-3xl font-extrabold leading-10'>Shivansh Agrawal</h3>
                <p className='text-2xl mb-3 leading-10'>Frontend Developer</p>
                <div className=''>
                    <button className='hover:bg-gray-700 hover:text-white cursor-pointer rounded-3xl bg-zinc-100 border-2 p-3 leading-4'>Download CV</button>
                    <button className='hover:bg-zinc-100 hover:text-black border-2 cursor-pointer rounded-3xl bg-gray-700 text-white p-3 leading-4'>Contact Info</button>

                </div>
                <div className='w-15 mt-2'>
                    <a target='_blank' href='https://www.linkedin.com/in/shivansh-agrawal-a183b6221/'>
                        <img className='w-6 h-6 objext-cover rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBvQjbLAmwjink00Ll5Jiq1tTRhFLexZ6ad6M5GHOE9A&s=10" alt="LinkedIn" />
                    </a>
                    <a target='_blank' href='https://github.com/shivanshagrawal24'>
                        <img className='w-6 h-6 objext-cover rounded-full' src="https://cdn-icons-png.flaticon.com/512/5968/5968866.png" alt="Github" />
                    </a>
                </div>

            </div>



        </div>
    </section>
  )
}

export default Test
