import React from "react";

export default function Form2() {

    function signUp(formData) {
        const email = formData.get("email")
        const pass = formData.get("password")
        console.log(email)
        console.log(pass)
    }

    return(
        <>
            <section>
                <form action={signUp}>
                    <label htmlFor="email">Email: </label>
                    <input type="email" name="email" id="email" />
                    <br />
                    <label htmlFor="password">Password: </label>
                    <input type="password" name="password" id="password" />
                    <br />
                    <button>Submit</button>
                </form>
            </section>
        </>
    )
}