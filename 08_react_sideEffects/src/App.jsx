import React from "react";
import { useState, useEffect } from "react";

export default function App() {

  const [starWarsData, setStarWarsData] = useState({})
  const [count, setCount] = useState(0)

  function handleCount() {
    setCount(prevCount => prevCount + 1)
  }

  console.log("rendering")

  useEffect(function() {
    console.log("use effect")
    fetch("https://dummyjson.com/users")
        .then(res => res.json())
        .then(data => setStarWarsData(data))
  }, [count])

  return (
    <>
      <button onClick={handleCount}>Add</button>
      {count}
      <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
    </>
  )
}