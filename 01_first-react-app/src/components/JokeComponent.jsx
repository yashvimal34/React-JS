import React from "react";

export default function JokeComponent(props) {
    return (
        <>
            {props.setup && <h2>Setup: {props.setup}</h2>}
            <h3>Puchline: {props.punchline}</h3>
            <hr />
        </>
    )
}