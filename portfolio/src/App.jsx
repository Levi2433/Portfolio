import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './index.css'
import Hero from './components/Hero'
import About from './components/About'
import Tools from './components/Tools'
import Studies from './components/Studie'
import Projects from './components/Project'
import Contact from './components/Contact'
import Loader from './components/Loader'  
const App = () => {
  return (
    <>
    <Loader />
    <Navbar />
    <Hero />
    <About />
    <Tools />
    <Projects />
    <Studies />
    <Contact />
    <Footer />
    </>
  )
}

export default App