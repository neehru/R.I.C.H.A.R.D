import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Camera from './Camera'
import Terminal from './Terminal'
import TeleopToggleButton from './TeleopToggleButton'


// message to user when they open app for first time
let initialTerminalMessage = [{id: 0, messageType: "welcome", 
    msg: "Welcome! Error and confirmation messages will show in this terminal"}];
let nextId = 1;

function App() {

  const [terminalMessages, setTerminalMessages] = useState(initialTerminalMessage);

  function MessageToTerminal(messageType, msg){
      setTerminalMessages([
          ...terminalMessages,
          {id: nextId++, messageType: messageType, msg: msg}
      ]);
  
      console.log("list:", JSON.stringify(terminalMessages));
  }

  return (
    <>
      <Navbar />
      <section id="main">
        <div id="left">
          <button onClick={() => MessageToTerminal("test", "Test message here")}>
            Test terminal
          </button>
          <TeleopToggleButton MessageToTerminal={ MessageToTerminal }/>
          <Terminal terminalMessages={ terminalMessages }/>
        </div>
        <div id="right">
          <Camera MessageToTerminal={ MessageToTerminal }/>
        </div>
      </section>

      <section id="spacer">
        <p>Neehru Tumber, 2027</p>
      </section>
    </>
  )
}

export default App
