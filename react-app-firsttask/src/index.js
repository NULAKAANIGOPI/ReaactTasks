import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

let greet = "";
let message = "";
let emoji = "";
let styling = {};
let bodystyling = {};
let cd = new Date(2026, 10, 26, 3, 30 , 45);
let time = cd.getHours();

// Morning
if (time >= 5 && time < 12) {
    greet = "Good Morning!";
    message = "A beautiful day is waiting for you. Make it count!";
    emoji = "🌅";
    styling = {
        background: "linear-gradient(to right, OrangeRed, DarkOrange, Gold)",
        color: "black"
    };
    bodystyling = {
        backgroundColor: "#F1E3C4"
    };
}

// Afternoon
else if (time >= 12 && time < 17) {
    greet = "Good Afternoon!";
    message = "Keep going! You are doing great. Enjoy your afternoon!";
    emoji = "☀️";
    styling = {
        backgroundColor: "white",
        color: "red"
    };
    bodystyling = {
        backgroundColor: "grey"
    };
}

// Evening
else if (time >= 17 && time < 21) {
    greet = "Good Evening!";
    message = "Take a moment to relax and enjoy your evening!";
    emoji = "🌇";
    styling = {
        backgroundColor: "#FCE4EC",
        color: "#880E4F"
    };
    bodystyling = {
        backgroundColor: "#D8A7B1"
    };
}

// Night
else {
    greet = "Good Night!";
    message = "Relax your mind and get ready for a fresh tomorrow.";
    emoji = "🌙";
    styling = {
        backgroundColor: "#1E293B",
        color: "#FFFFFF"
    };
    bodystyling = {
        backgroundColor: "#203B70"
    };
}

// Date
let date = cd.toLocaleDateString("en-GB");

// Time
let currentTime = cd.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
});

// Button Function
function makeTodayAmazing() {
    alert("Have an amazing day! Keep smiling 😊");
}

ReactDOM.createRoot(document.getElementById("root")).render(
    <>

        <div className="main-container" style={bodystyling}>
            <h1 className="heading">MY DAY</h1>
            <div className="card" style={styling}>
                <p className="title">A MESSAGE JUST FOR YOU</p>
                <div className="emoji">{emoji}</div>
                <h1 className="greeting">{greet}</h1>
                <p className="message">{message}</p>
                <hr/>
                <div className="date-time">
                    <div>
                        <p>DATE</p>
                        <span>{date}</span>
                    </div>
                    <div>
                        <p>TIME</p>
                        <span>{currentTime}</span>
                    </div>
                </div>
                <hr/>
                <button onClick={makeTodayAmazing}>MAKE TODAY AMAZING</button>
            </div>
        </div>
    </>
);