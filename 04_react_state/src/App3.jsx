import React from "react";

export default function App3() {

    const [myFavoriteThings, setMyFavoriteThings] = React.useState([])
    const allFavoriteThings = ["🍕", "🍔", "🍟", "🌭", "🍿", "🧂"]
    const thingsElements = myFavoriteThings.map(thing => 
    <p key={thing}>{thing}
    </p>)

        function addFavoriteThings(){
            setMyFavoriteThings(prevFavThings => [...prevFavThings, allFavoriteThings[prevFavThings.length]])
        }

    return (
        <>
        <h2>{thingsElements}</h2>
        <button onClick={addFavoriteThings}>Add Item</button>
        </>
    )
}