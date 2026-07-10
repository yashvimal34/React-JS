import React from "react";
import HeaderComponent from "./components/HeaderComponent.jsx";
import MainComponent from "./components/MainComponent.jsx";
import "./index.css"

export default function App() {
  return (
  <>
    <div className="container">
      <HeaderComponent />
      <MainComponent />
    </div>
  </>
  )
}