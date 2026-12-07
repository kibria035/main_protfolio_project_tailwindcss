import React from 'react'
import './index.css'
import Navbar from './components/layout/Navbar'
import Navbar1 from './components/layout/Navbar1'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Offers from './components/sections/Offers'
import Contact from './components/sections/Contact'

import Testimonials from './components/sections/Testimonials'
import Projects from './components/sections/Projects'
import Hero1 from './components/sections/Hero1'
const App = () => {
  return (
    <div className='min-h-screen bg-black'>
      {/* <Navbar /> */}
      <Navbar1 />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Offers />
        <Hero1 />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div >
  )
}

export default App
