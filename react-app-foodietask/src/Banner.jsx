import React from 'react';
import ReactDom from 'react-dom/client'
import './Banner.css';

function Banner() {
    return (
        <>
        <section className="banner">
            <div className="banner-content">
                <p className="tagline">GOOD FOOD, GOOD MOOD</p>
                <h1> Delicious food,<br /> delivered to your<br />door!</h1>
                <p className="description"> Discover your favourite meals from the bestrestaurants around you.</p>
                <div className="search-box">
                    <input type="text" placeholder="Search your favourite food..."/>
                    <button>Search</button>
                </div>
            </div>
            <div className="banner-image">
                <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900" alt="anything"/>
            </div>
        </section>
        </>
    );
}
export default Banner;