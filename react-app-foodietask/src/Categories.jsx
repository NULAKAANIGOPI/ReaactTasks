import React from 'react';
import './Categories.css';

function Categories() {
    return (
        <>
            <div className='container'>
                <h1>Explore</h1>
                <div className='abc'>
                    <h1>Browse By Category</h1>
                    <p>Something delicious For every craving</p>
                </div>
                <div>
                    <div className='card'>
                        <h1>🍕</h1>
                        <h2>Pizza</h2>
                    </div>
                    <div className='card'>
                        <h1>🍔</h1>
                        <h2>Burger</h2>
                    </div>
                    <div className='card'>
                        <h1>🥘</h1>
                        <h2>Biryani</h2>
                    </div>
                    <div className='card'>
                        <h1>🍰</h1>
                        <h2>Deserts</h2>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Categories;