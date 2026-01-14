import { useState } from 'react'
import './App.css'
import Header from './conponents/header'
import Main from './conponents/main'
import Content from './conponents/skills'
import Footer from './conponents/footer'
import ValueSection from './conponents/value'



function App() {
  
  return (
    <>
    <Header/>
    <Main/>
    <Content/>
    <ValueSection/>
    <Footer/>
    </>
  )
}

export default App
