
import React from 'react';
import './Footer.css';

function Footer() {
    return (
        <>
        <footer className="footer">
            <div className="footer-logo">
                <h1> FullStack Foodie<span>Hub.</span></h1>
                <p> Bringing happiness to your table, one meal at a time.</p>
            </div>

            <div className="footer-explore">
                <h3>Explore</h3>
                <nav>
                    <a href="https://www.facebook.com/">Home</a>
                    <a href="https://www.facebook.com/">Menu</a>
                    <a href="https://www.facebook.com/">Offers</a>
                </nav>
            </div>
            <div className="footer-contact">
                <h3>Contact</h3>
                <p>hello@foodiehub.com</p>
                <p>+91 98765 43210</p>
            </div>
        </footer>
        </>
    );
}

export default Footer;
