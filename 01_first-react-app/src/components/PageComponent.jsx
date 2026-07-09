import React from "react"
import HeaderComponent from "./HeaderComponent.jsx"
import MainComponent from "./MainComponent.jsx"
import FooterComponent from "./FooterComponent.jsx"
import "../assets/index.css";

export default function Page() {
    return (
    <>
    <HeaderComponent />
    <MainComponent />
    <FooterComponent />
    </>
    )
}