import React from "react";
import JokeContext from "./context/JokeContext.js";
import JokeComponent from "./components/JokeComponent.jsx";

export default function App(props) {

    const jokeElements = JokeContext.map((joke) => {
        return <JokeComponent setup={joke.setup} punchline={joke.punchline} />
    })
    return(
    <>
    {jokeElements}
    </>
    )
}