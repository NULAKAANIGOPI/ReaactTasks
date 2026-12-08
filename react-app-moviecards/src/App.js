
import React from 'react';
import PropEx from './MyComponent/PropEx';
import "./App.css";

let movies = [
    { url: "assets/bahubali.jpg" },
    { url: "assets/godfather.jpeg" },
    { url: "assets/dearcomrade.jpeg" },
    { url: "assets/pushpa2.jpeg" },
    { url: "assets/varsham.jpg" },
    { url: "assets/syam.jpeg" },
    { url: "assets/virupak.jpeg" },
    { url: "assets/annimanchi.jpeg" },
    { url: "assets/jersey.jpg" },
    { url: "assets/fidaa.jpeg" },
];

export default function App() {
    return (
    <div className="movie-list">
        {movies.map((cv, index) => (
            <PropEx
                key={cv.url}
                url={cv.url}
                number={index + 1}
            />
        ))}
    </div>
);
}
