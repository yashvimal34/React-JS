import React from "react";

export default function Form2() {

    function signUp(formData) {
    /*
        const email = formData.get("email")
        const pass = formData.get("password")
        const desc = formData.get("description")
        const radio = formData.get("employement Status")
        const checkBox = formData.getAll("timings")
        const selectCity = formData.get("selectCity")
        console.log(email)
        console.log(pass)
        console.log(desc)
        console.log(radio)
        console.log(checkBox)
        console.log(selectCity)
    */ 

        // Above is the long way to grab the forms detailed, there is another method in javascript built properties.

        const data = Object.fromEntries(formData)
        const timings = formData.getAll("timings")

        const alldata = {
            ...data,
            timings
        }
        console.log(alldata)
    }

    return(
        <>
            <section>
                <form action={signUp}>
                    <label htmlFor="email">Email: </label>
                    <input type="email" defaultValue="john@gmail.com" name="email" id="email" />
                    <br />
                    <label htmlFor="password">Password: </label>
                    <input type="password" defaultValue="password" name="password" id="password" />
                    <br />
                    <label htmlFor="description">Description: </label>
                    <textarea id="description" name="description" placeholder="Type something here..."></textarea>
                    <br />

                    <fieldset>
                        <legend>Employee Status</legend>
                    <label>
                        <input type="radio" name="employement Status" value="Hybrid" />
                        Hybrid
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="employement Status" defaultChecked={true} value="Full Time" />
                        Full Time
                    </label>
                    <br />
                    <label>
                        <input type="radio" name="employement Status" value="Part Time" />
                        Part Time
                    </label>
                    </fieldset>

                    <br />


                    <fieldset>
                        <legend>Select Timings: select any two timings</legend>
                    <label>
                        <input type="checkbox" name="timings" value="7:00 AM - 12:00 PM" />
                        7:00 AM - 12:00 PM
                    </label>
                    <br />
                    <label>
                        <input type="checkbox" name="timings" defaultChecked={true} value="1:00 PM - 5:00 PM" />
                        1:00 PM - 5:00 PM
                    </label>
                    <br />
                    <label>
                        <input type="checkbox" name="timings" value="6:00 PM - 11:00PM" />
                        6:00 PM - 11:00PM
                    </label>
                    </fieldset>

                    <br />

                    <label htmlFor="selectCity">Select City: </label>
                    <select id="selectCity" name="selectCity" defaultValue="">
                        <option value="" disabled>Select</option>
                        <option value="Lucknow">Lucknow</option>
                        <option value="Kanpur">Kanpur</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Noida">Noida</option>
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Mumbai">Mumbai</option>
                    </select>
                        <br />
                    <button>Submit</button>
                </form>
            </section>
        </>
    )
}