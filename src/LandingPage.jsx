import { useState } from "react";
import "./LandingPage.css";
import '@fontsource-variable/mona-sans';
import logo from "./assets/logo_mascot.png";

export default function LandingPage() {

    return(<>
        
        <nav>
            <div className="container-fluid">
                <a className="navbar-brand" href="#"> <img src={logo} className="logo" alt="Logo" /> </a>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li className="sign-up"><a href="#">Sign Up</a></li>
                        <li className="sign-in"><a href="#">Sign In</a></li>
                    </ul>
            </div>
        </nav>
        

        <div className="container-cen">
            <div className="heading">
                <h1>Conversation that <span>moves at your speed.</span> </h1>
                <p>The delightful, instant workspace chat built to keep your team in sync, in flow, and in touch.</p>
            </div>
        </div>
    
    </>
    
)

}