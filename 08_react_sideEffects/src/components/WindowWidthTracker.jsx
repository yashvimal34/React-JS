import React from "react";
import { useEffect, useState } from "react";

export default function WindowWidthTracker() {

    const [windowWidth, setWindowWidth] = useState(window.innerWidth)
    
    useEffect(() => {
        function watchWindowWidth () {
            console.log("Resized")
                setWindowWidth(window.innerWidth)
            }
            window.addEventListener('resize', watchWindowWidth)
            return function() {
                console.log("Cleaning Uo...")
                window.removeEventListener('resize', watchWindowWidth)
            }  
    }, [])

    return (
        <>
            <h1>Window Wdith: {windowWidth}</h1>
        </>
    )
}