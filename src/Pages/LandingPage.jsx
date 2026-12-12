import { useState } from "react";
import '@fontsource-variable/mona-sans';
import logo from "../assets/logo_mascot.png";
import MascotCanvas from "../Components/MascotCanvas";
import PixelGrid from "../Components/PixelGrid";
import "../css/LandingPage.css";
import Navbar from "../Components/Navbar";
import { Link } from "react-router-dom";

export default function LandingPage() {

    return(<>
        
        {/* <nav>
            <div className="container-fluid">
                <a className="navbar-brand" href="#"> <img src={logo} className="logo" alt="Logo" /> </a>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li className="sign-in"><a href="#">Sign In</a></li>
                        
                    </ul>
            </div>
        </nav> */}
        

        <Navbar/>

        <div className="container-cen">
            <div className="heading">
                <h1>Conversation that <span>moves at your speed.</span> </h1>
                <p>The delightful, instant workspace chat built to keep your team in sync, in flow, and in touch.</p>
            </div>

            <div className="btn-sign-up">
                <Link to="/sign-in"><button className="sign-up">Get Started</button></Link>
            </div>
        </div>
    



        <div className="mascot-container">
        <MascotCanvas />  
        {/* Model is used here (we need to optmize it for later) */}
        {/* <p>Model is here</p> */}
        </div>


        <div className="pixel-grid-container"  >
            <PixelGrid size={6}/>
        </div>
    </>
    
)

}