import { useState } from 'react'

import './App.css'
import Nav from './Components/Nav'
import Hero from './Components/Hero'
import { Route, Routes } from 'react-router-dom'
import About from './Components/About'
import Experience from './Components/Experience'
import Projects from './Components/Projects'
import Contacts from './Components/Contacts'
import Footer from './Components/Footer'
import { Analytics } from "@vercel/analytics/react"


function App() {
  const [dark, setDark] = useState(false)


  return (
    <>
      <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'} flex flex-col w-full min-h-screen`}>
        <div className='flex justify-end pt-2 pr-5 items-end'>
          <button onClick={() => setDark(!dark)} className={`${dark ? 'bg-zinc-100 text-black' : 'bg-black text-white'} w-15 h-15 border rounded-2xl`} type='checkbox' >{dark ? 'Light Mode' : 'Dark Mode'}</button>
        </div>
        <Nav dark={dark} />
        <Routes>
          <Route path='/' element={<Hero dark={dark} setDark={setDark} />} />
          <Route path='/about' element={<About dark={dark} />} />
          <Route path='/experience' element={<Experience dark={dark} />} />
          <Route path='/projects' element={<Projects dark={dark} />} />
          <Route path='/contact' element={<Contacts dark={dark} />} />
        </Routes>
        {/* <Hero dark={dark}/>
        <About dark={dark}/>
        <Experience dark={dark}/>
        <Projects dark={dark}/>
        <Contacts dark={dark}/> */}

        <Footer dark={dark} />

      </div>
      <Analytics />
    </>
  )
}

export default App
