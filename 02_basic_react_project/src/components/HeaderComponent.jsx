import React from "react";
import reactLogo from "../assets/images/react.svg";

export default function HeaderComponent() {
    return (
    <>
         <header>
            <nav>
                <img className="logo" src={reactLogo} alt="react_logo" />
                <span>React Facts</span>
            </nav>
        </header>
    </>
    )
}