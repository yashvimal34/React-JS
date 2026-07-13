import React from "react";
import starEmpty from  "./assets/star-empty.png"
import starFilled from "./assets/star-filled.png"

export default function App4() {
    const [contact, setContact] = React.useState({
        firstName: "John",
        lastName: "Doe",
        phone: "+91-2345678876",
        email: "rdx@gmail.com",
        isFavorite: false
    })

    let starIcon = contact.isFavorite === true ? starFilled : starEmpty
    let altText = contact.isFavorite === true ? "add to fav" : "remove from fav"
    let labelText = contact.isFavorite === true ? "Add To Fav" : "Remove From Fav"

    function toggleFavorite() {
        setContact(prevContact => ({
                ...prevContact,
                isFavorite: !prevContact.isFavorite
            }))
    }

    return(
        <>
            <h1>{contact.firstName}</h1>
            <h1>{contact.lastName}</h1>

            <img 
                onClick={toggleFavorite}
                src={starIcon}
                aria-label={labelText} 
                alt={altText} />

            <p>{contact.email}</p>
            <p>{contact.phone}</p>
        </>
    )

}