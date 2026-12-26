import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Camera from './Camera'
import Terminal from './Terminal'

function App() {

  return (
    <>
      <Navbar />
      <section id="main">
        <div id="left">
          <p>left</p>
          <Terminal />
        </div>
        <div id="right">
          <Camera />
          <p>right</p>
        </div>
      </section>

      {/* <section id="spacer"></section> */}
    </>
  )
}

export default App
