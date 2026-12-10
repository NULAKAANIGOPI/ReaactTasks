
import React, { useState } from 'react';
import './MyInstaEx.css';
export default function MyInstaEx() {

    const [like, setLike] = useState(false);
    const [count, setCount] = useState(0);

    const handleLike = () => {
        if (like) {
            setLike(false);
            setCount(count - 1);
        } else {
            setLike(true);
            setCount(count + 1);
        }
    };

    return (
       <div className='container'>
         <div className="post">

            <header className="profile">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXO95G5L85E0rxTiO6h23wrAMpXeh7evmt3DZSVBBKeg&s=10" alt="profile" />
                <h2>Hero</h2>
            </header>

            <main>
                <img className="post-image"  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSdl4MLggO93IWwRqfO77zGrZ_hqxKsqfs40vgDpMkVw&s=10"  alt="beach" />
            </main>

            <footer>
                <h2 onClick={handleLike}>{like ? "❤️" : "🤍"} </h2>

                <h3>{count} Likes</h3>
                <p><b>Hero</b> Enjoying the beach! 🌊</p>
            </footer>

        </div>
       </div>
    );
}
