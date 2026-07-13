import React from "react";

export default function App2() {
    const  [isGoingOut, setIsGoingOut] = React.useState(true)

    function handleClick() {
        setIsGoingOut(prev => !prev)
    }

  return (
    <main>
      <h1 className="title">I am feeling very bored, should I go outside?</h1>
      <button 
        onClick={handleClick} 
        aria-label={`Current answer is ${isGoingOut ? "Yes" : "No"}. Click to Change it.`}>
        {isGoingOut ? "Yes" : "No"}
    </button>
    </main>
  )
}