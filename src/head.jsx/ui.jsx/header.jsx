import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaBars } from "react-icons/fa6";
export const Headers=()=>{
    const[ openHumburger,setHumburger]=useState(false);
const handleButtonToggle=()=>{
    return  setHumburger(!openHumburger);
};
return(
    <header>
        <div className=" container"> 
            <div className="  navbar-grid">
<div className=" logo">
<NavLink to="/">
    <h1>  Triply</h1>
    </NavLink>
</div>
<nav className={openHumburger ? "mob" : "web"}>

    <ul>
        <li>
            <NavLink to="/">
            Home
            </NavLink>
            </li>
        <li>
<NavLink to="/about">
About
</NavLink>
        </li>
        
        <li>
            <NavLink to="/contact">
            Contact
            </NavLink>
            </li>
    </ul>
</nav>
<div className="hamburger-menu">
    <button onClick={handleButtonToggle}>
        <FaBars />
    </button>
</div>

            </div>

        </div>
    </header>
);
    

};
