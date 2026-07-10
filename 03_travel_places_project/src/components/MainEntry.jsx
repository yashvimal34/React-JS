import React from "react";
import marker from "../images/marker.png"
import fuji from "../images/fuji.webp"

export default function MainEntry(props) {
    console.log(props)
    return (
        <>
            <main className="entry">
                <div className="image-container">
                   <img className="fuji" src={props.imgMount} alt="fuji" />
                </div>

                <div>
                   <span><img className="marker" src={props.imgMarker} />
                    {props.countryName} <a href={props.location}><span>{props.clickToViewOnGoogle}</span></a></span>

                    <h1>{props.name}</h1>
                    <h4>{props.date}</h4>

                    <p>{props.aboutMount}</p>
                </div>
            </main>
        </>
    )
}