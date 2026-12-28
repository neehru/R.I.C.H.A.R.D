import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Camera from './Camera'
import Terminal from './Terminal'
import { MessageToTerminal } from './Terminal'

function App() {

  return (
    <>
      <Navbar />
      <section id="main">
        <div id="left">
          <button onClick={() => MessageToTerminal("error", "Issue here")}>
            Test terminal
          </button>
          <Terminal />
        </div>
        <div id="right">
          <Camera />
        </div>
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App
