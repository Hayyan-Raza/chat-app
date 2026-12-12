import { useEffect, useState } from "react";
import "../css/dashboard.css";


export default function Dashboard() {

    return(

        <>
        
        <div className="container">
            <div className="sidebar">
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Profile</a></li>
                    <li><a href="#">Settings</a></li>
                </ul>
            </div>
            <div className="main-content">

            </div>

        </div>
        
        </>

    )


}