import React from "react";
import { useState, useEffect } from "react";

export function FetchingAPI() {

  const [starWarsData, setStarWarsData] = useState({})
  const [count, setCount] = useState(1)

  console.log("rendering")


  function handleCount() {
    setCount(prevCount => prevCount + 1)
  }

  
  useEffect(function() {
     console.log("effected")
     fetch(`https://dummyjson.com/users/${count}`)
        .then(res => res.json())
        .then(data => setStarWarsData(data))
  }, [count])

  // function handleCount() {
  //   setCount(prevCount => prevCount + 1)
  // }

  // console.log("rendering")

  // useEffect(function() {
  //   console.log("use effect")
  //   fetch("https://dummyjson.com/users")
  //       .then(res => res.json())
  //       .then(data => setStarWarsData(data))
  // }, [count])

  return (
    <>
      <button onClick={handleCount}>Add</button>
      {count}
      <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
    </>
  )
}