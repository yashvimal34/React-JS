import React from "react";
import Header from "./components/Header.jsx";
import MainEntry from "./components/MainEntry.jsx";
// import marker from "./images/marker.png";
// import fuji from "./images/fuji.webp";
// import everest from "./images/everest.webp"
// import k2 from "./images/k2.webp";
import TravelApiContext from "./context/TravelApiContext.js";

export default function App(props) {

    const travelPlaces = TravelApiContext.map((travelPlace) => {
        return (
         <MainEntry
            key={travelPlace.id}
            {...travelPlace}
         />
        )      
    })

    return (
        <>
            <Header />
            <div className="container">
                {travelPlaces}
            </div>
        </>
    )
}