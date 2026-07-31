import React from "react";

export default function JokeComponent(props) {

    const [isShown, setIsShown] = React.useState(false)
    
    function toggelShown(){
        setIsShown(prevShown => !prevShown)
    }

    function handleButton() {
        return isShown ? "Hide Punchline" : "Show Punchline"
    }

    return (
        <>
            {props.setup && <h2>Setup: {props.setup}</h2>}  {/* this is first way to do condtional rendering using "ampersand(&&)" */}
            {isShown ? <h3>Puchline: {props.punchline}</h3> : null}  {/* this is second way to do condtional rendering using ternary */}
            <button onClick={toggelShown}>{handleButton()}</button>
            <hr />
        </>
    )
}