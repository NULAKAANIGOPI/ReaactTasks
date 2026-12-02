import React from 'react';
import './Navbar.css';

function Navbar() {
    return (
        <>
            <header>
                <div id="heading">Foodie<span id="headingpart">Hub</span></div>
                <nav>
                    <a href="/Home">Home</a>
                    <a href="/Menu">Menu</a>
                    <a href="/Offers">Offers</a>
                    <a href="/About">About</a>
                </nav>
                <div><button id="loginButton">Login</button></div>
            </header>
        </>
    )

};
export default Navbar;