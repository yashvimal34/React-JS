import React from "react"
import PropsConcepts1 from "./propsConcept1.jsx";

export default function App(props) {
    return (
        <>
            <div className="contacts">
                <PropsConcepts1
                    name="Mr. Yash"
                    phone="123456789"
                />
                <PropsConcepts1
                    name="Mr. Rahul"
                    phone="023849034"
                />
                <PropsConcepts1
                    name="Mr. Krishna"
                    phone="293048934"
                />
            </div>
        </>
    )
}