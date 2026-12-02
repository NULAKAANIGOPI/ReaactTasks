import React from 'react';
import './FoodCard.css';

function FoodCard() {
    return (
        <div className="food-container">

            {/* Heading */}
            <h1 id="head">Customer Favourites</h1>

            <div className="abc">
                <h1>Popular Dishes</h1>
                <p>Something delicious for every craving</p>
            </div>

            {/* Food Cards */}
            <div className="food-list">

                {/* Biryani */}
                <div className="card">
                    <img
                        src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600"
                        alt="Biryani"
                    />

                    <div className="details">
                        <span>
                            <h1>Biryani</h1>
                            <h1 className="price">₹99.00</h1>
                        </span>

                        <h2>Aromatic Dum Biryani</h2>

                        <span className="rating">
                            <h2>⭐ 4.6</h2>
                            <h2>15-20 min</h2>
                        </span>
                    </div>
                </div>

                {/* Pizza */}
                <div className="card">
                    <img
                        src="https://plus.unsplash.com/premium_photo-1673439304183-8840bd0dc1bf?w=600"
                        alt="Pizza"
                    />

                    <div className="details">
                        <span>
                            <h1>Margherita Pizza</h1>
                            <h1 className="price">₹99.00</h1>
                        </span>

                        <h2>Classic Cheese And Tomato</h2>

                        <span className="rating">
                            <h2>⭐ 4.6</h2>
                            <h2>15-20 min</h2>
                        </span>
                    </div>
                </div>

                {/* Burger */}
                <div className="card">
                    <img
                        src="https://plus.unsplash.com/premium_photo-1683619761492-639240d29bb5?w=600"
                        alt="Burger"
                    />

                    <div className="details">
                        <span>
                            <h1>Cheese Burger</h1>
                            <h1 className="price">₹99.00</h1>
                        </span>

                        <h2>Juicy and Full of Flavor</h2>

                        <span className="rating">
                            <h2>⭐ 4.6</h2>
                            <h2>15-20 min</h2>
                        </span>
                    </div>
                </div>

                {/* Brownie */}
                <div className="card">
                    <img
                        src="https://media.istockphoto.com/id/1346297725/photo/chocolate-brownie.jpg?s=612x612&w=0&k=20&c=v1HefoLzAVq_9bfMHMBan2HnKhMCZjRQt8wb4V-cDyk="
                        alt="Chocolate Brownie"
                    />

                    <div className="details">
                        <span>
                            <h1>Chocolate Brownie</h1>
                            <h1 className="price">₹99.00</h1>
                        </span>

                        <h2>Rich and Fudgy Delight</h2>

                        <span className="rating">
                            <h2>⭐ 4.6</h2>
                            <h2>15-20 min</h2>
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default FoodCard;