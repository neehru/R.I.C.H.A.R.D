import { useState } from 'react'
import MarsWorksLogo from '/home/student/Marsworks/src/R.I.C.H.A.R.D/richard-app/src/assets/mw_logo_transparent.png'
import './App.css'

function Navbar(){
    return(
        <>
            <section id="navbar">
                <img src={MarsWorksLogo} className="MarsWorksLogo" alt="Project MarsWorks logo"></img>
                <h3>R.I.C.H.A.R.D</h3>
            </section>
        </>
    )
}


export default Navbar