import {useState} from "react";
import mascot from "../assets/mascot-peaking.png";
import Navbar from "../Components/Navbar";
import logo from "../assets/logo_mascot.png";
import "../css/sign-in.css";

export default function SignIn(){
 const [activeTab, setActiveTab] = useState("signup");
    return(

        <>
                <nav>
                   <div className="container-fluid">
                       <a className="navbar-brand" href="#"> <img src={logo} className="logo" alt="Logo" /> </a>
                           <ul>
                               <li><p>Already have an account? <a style={{ color: 'rgb(149, 61, 255)' }} href="/login">Log in</a> or <a style={{ color: 'rgb(149, 61, 255)' }} href="/">back to home</a></p></li>       
                           </ul>
                   </div>
               </nav>



           <div className="card-container">
  <div className="card">
    <div className="toggle">
            <button
              type="button"
              className={activeTab === "signup" ? "active" : ""}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>

            <button
              type="button"
              className={activeTab === "signin" ? "active" : ""}
              onClick={() => setActiveTab("signin")}
            >
              Sign In
            </button>
          </div>

    <form className="form-content">
      <div className="input-group">
        <label htmlFor="fullName">Full Name</label>
        <input id="fullName" type="text" placeholder="Username" />
      </div>

      <div className="input-group">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Email" />
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Password" />
      </div>

      <label htmlFor="remember" className="checkbox-group">
        <input type="checkbox" id="remember" name="remember" />
        <span>
          I agree to the{' '}
          <span style={{ color: 'rgb(149, 61, 255)' }}>Terms of Service</span> and{' '}
          <span style={{ color: 'rgb(149, 61, 255)' }}>Privacy Policy</span>
        </span>
      </label>

      <button type="submit" className="Submit">Submit</button>
       {/* {activeTab === "signup" ? "Sign Up" : "Sign In"} */}
    </form>
  </div>
</div>


        
        </>

    )



}