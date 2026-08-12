import React from "react";
import { useState } from "react";
import WindowWidthTracker from "./WindowWidthTracker.jsx";

export default function ToggleButton() {

    const [show, setShow] = useState(true)

    function handleToggle() {
        setShow(prevShow => !prevShow)
    }

    return (
        <>

            <button onClick={handleToggle}>Toggle window Tracker</button>
            {show ? <WindowWidthTracker /> : null}
        </>
    )
}