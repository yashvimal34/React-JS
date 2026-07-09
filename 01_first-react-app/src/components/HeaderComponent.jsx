import React from "react";
import reactLogo from "../assets/images/reactLogo.webp";

export default function HeaderComponent() {
    return(
    <>
        <header className="header">
            <img className="logo" src={reactLogo} alt="" />
            <nav>
                <ul className="nav-list">
                    <li className="nav-list-item">Pricing</li>
                    <li className="nav-list-item">About</li>
                    <li className="nav-list-item">Contact</li>
                </ul>
            </nav>
        </header>
    </>
    )
}