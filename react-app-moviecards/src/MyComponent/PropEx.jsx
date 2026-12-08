import React from "react";
import "./propEx.css";

export default function PropEx(movie) {
    return (
        <div>
            <div className="movie-card">
                <div className="rank">{movie.number}</div>
                <img src={movie.url} alt="movie" />
            </div>
        </div>
    );
}