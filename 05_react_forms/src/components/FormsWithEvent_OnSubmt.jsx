import React from "react";

export default function Form1() {

  function handleSubmit(event) {
    event.preventDefault()
    const formEl = event.currentTarget
    const formData = new FormData(formEl)
    const email = formData.get("email")
    console.log(email)
    formEl.reset()
  }

  // This is the longer way to access the details of forms, using onSubmit functinality.

  return(
    <>
      <section>
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit} method="POST">
          <label htmlFor="email">Email: </label>
          <input id="email" type="email" name="email" placeholder="john@gmail.com" />
          <br />
          <label htmlFor="password">Password: </label>
          <input id="password" type="password" name="password" placeholder="********" />
          <br />
          <button>Submit</button>
        </form>
      </section>
    </>
  )
}