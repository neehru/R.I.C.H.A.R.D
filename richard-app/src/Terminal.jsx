import { useState } from 'react'
import './App.css'

function Terminal({ terminalMessages }){

    return(
        <>
            <section id="terminal">
                <div id="terminal_header">
                    <p>R.I.C.H.A.R.D ~ bash</p>
                </div>
                <div id="terminal_body">
                    {[...terminalMessages].reverse().map(tl => (
                        <p key={tl.id}>
                            <span className="heading"> {tl.messageType}@R.I.C.H.A.R.D</span>
                            <span className="whiteText">: ~$ </span>
                            <span className="message">{tl.msg}</span>
                        </p>
                    ))}
                </div>
            </section>
        </>
    )
}


export default Terminal