import { useState } from "react";
import "./Navbar.css"

function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false);
    
    return(
        <nav className = "navbar">
            <div className="logo" >
                Logo
            </div>
            <div className={menuOpen ? "nav-link active": "nav-links"}>
                <a href="#home" onclick={() => setMenuOpen(fasle)}> Home</a>
                <a href="#how-it-works" onclick={() => setMenuOpen(fasle)}> How it works</a>
                <a href="#features" onclick={() => setMenuOpen(fasle)}> Features</a>
                <a href="#pricing" onclick={() => setMenuOpen(fasle)}> Pricing</a>
                <button className = "account-btn" >
                    Create Account
                </button>
            </div>
            <button className = "humburger" onClick={()=> setMenuOpen(! menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </button>

        </nav>
    );
}

export default Navbar;
