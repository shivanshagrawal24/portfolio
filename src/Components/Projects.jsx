import React from 'react'

const Projects = ({dark}) => {
  return (
    <>
      <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'}`}>
        <div className='flex flex-col  justify-center items-center'>
          <p>Browse My Recent</p>
          <h1 className='text-5xl font-extrabold'>Projects</h1>
        </div>
        <div className='flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0.5 lg:gap-6'>
          <div className='flex flex-col justify-center items-center w-100 h-120  border-2 rounded-4xl mt-4'>
            <img className='w-80 h-80 object-cover mb-2 rounded-3xl' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgKCeIL9DJ8Nhldy_Vy_K6w9vwUFVkpCGumz0mzYIvo-zerPccDEazqhk&s=10" alt="" />
            <h1 className='flex justify-center text-3xl'>Currency Convertor</h1>
            <div className='flex gap-2 mt-2'>
              <button className='hover:bg-gray-700 hover:text-white cursor-pointer border rounded-3xl w-30 h-10'>Github</button>
              <button className='hover:bg-gray-700 hover:text-white cursor-pointer border rounded-3xl w-30 h-10'>Live Demo</button>
            </div>
          </div>
          <div className='flex flex-col justify-center items-center w-100 h-120 border-2 rounded-4xl mt-4'>
            <img className='w-80 h-80 object-cover mb-2 rounded-3xl' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBZrphkBhDaaYhgXl1E58fU32H8vt6W0qmVwgnXLnjdWX6-7V_-RpYGMm4&s=10" alt="" />
            <h1 className='flex justify-center text-3xl'>To-Do List</h1>
            <div className='flex gap-2 mt-2'>
              <button className='hover:bg-gray-700 hover:text-white cursor-pointer border rounded-3xl w-30 h-10'>Github</button>
              <button className='hover:bg-gray-700 hover:text-white cursor-pointer border rounded-3xl w-30 h-10'>Live Demo</button>
            </div>
          </div>
          <div className='flex flex-col justify-center items-center w-100 h-120 border-2 rounded-4xl mt-4'>
            <img className='w-80 h-80 object-cover mb-2 rounded-3xl' src="https://img.magnific.com/premium-photo/oldworld-milling-rustic-tradition-stone-grinding-semolina-flour_1289069-9290.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            <h1 className='flex justify-center text-3xl'>Mahadev Flour Mill</h1>
            <p className='flex justify-center text-sm'>(My Own Business Website)</p>
            <div className='flex gap-2 mt-2'>
              <button className='hover:bg-gray-700 hover:text-white cursor-pointer border rounded-3xl w-30 h-10'>Github</button>
              <button className='hover:bg-gray-700 hover:text-white cursor-pointer border rounded-3xl w-30 h-10'>Live Demo</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Projects
