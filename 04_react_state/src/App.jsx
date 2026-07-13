import React from "react";

export default function App() {

  const [count, setCount] = React.useState(0)

  function handleClickIncrese() {
    setCount(addCount => addCount + 1)
  }

  /*
    NOTE: if you ever need the old value of state to help you determine the new value of state, you should pass a callback function to you state setter function instead of using state directly. This callback function will receive the old value of state as its parameter, which you can then use to determine your new value of state.
  */
  
  function handleClickDecrease() {
    setCount(minusCount => minusCount - 1)
  }

  return (
    <main>
      <h1 className="title">Is state important to know?</h1>
      <button className="value" onClick={handleClickIncrese}>+</button>
      <h2>{count}</h2>
      <button className="value" onClick={handleClickDecrease}>-</button>
    </main>
  )
}