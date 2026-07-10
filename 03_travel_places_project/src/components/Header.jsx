import React from "react";
import globeImage from "../images/globe.png";

export default function Header() {
    return (
        <>
            <header className="header">
                <img className="image" src={globeImage} alt="aklsjdf" />
                <h1 className="heading">my travel journal.</h1>
            </header>
        </>
    )
}