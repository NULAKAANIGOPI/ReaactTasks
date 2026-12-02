import React from 'react';
import './Offers.css';

function Offers() {
    return (
        <>
        <div className="offers-container">
            <div className="offer-content">
                <h4>LIMITED TIME OFFER</h4>
                <h1> Good food deserves<br />a great deal!</h1>
                <p> Enjoy 20% OFF on your first order.</p>
                <button>Use code: FIRST20</button>
            </div>
            <div className="offer-discount">
                <h1>20%</h1>
                <h4>OFF</h4>
            </div>
       </div>
       </>
    );
}
export default Offers;
