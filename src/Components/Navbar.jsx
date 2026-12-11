import {useState} from "react";
import logo from "../assets/logo_mascot.png";
import "../css/LandingPage.css";

export default function Navbar(){

 return(

    <>
        <nav>
            <div className="container-fluid">
                <a className="navbar-brand" href="#"> <img src={logo} className="logo" alt="Logo" /> </a>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li className="sign-in"><a href="#">Sign In</a></li>
                        
                    </ul>
            </div>
        </nav>
    </>

 );

}