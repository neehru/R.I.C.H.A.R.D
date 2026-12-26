import { useState } from 'react'
import MarsWorksLogo from '/home/student/Marsworks/src/R.I.C.H.A.R.D/richard-app/src/assets/MarsWorksLogo.png'
import './App.css'

function Navbar(){
    return(
        <>
            <section id="navbar">
                <img src={MarsWorksLogo} className="MarsWorksLogo" alt="Project MarsWorks logo"></img>
                <h3><b>Project MarsWorks </b>R.I.C.H.A.R.D</h3>
            </section>
        </>
    )
}


export default Navbar