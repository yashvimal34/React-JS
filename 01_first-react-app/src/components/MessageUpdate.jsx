import React from "react";

export default function MessageUpdate() {
    const [messages, setMessages] = React.useState(["a", "b"])

    function handleMessages() {
        if(messages.length === 0){
            return "You are all caught up!!"
        } else if(messages.length === 0){
            return  `You have ${messages.length} umread messsage`
        } else{
            return `You have ${messages.length} unread messages`
        }
    }

    return(
        <>
            <div>
                <h1>{handleMessages()}</h1>
            </div>
        </>
    )
}