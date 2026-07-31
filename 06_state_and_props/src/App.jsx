import React from "react"
import pads from "./pads.js"
import PadComponent from "./PadComponent.jsx"

export default function App() {

  const [padsData, setPadsData] = React.useState(pads)

  function toggle(id){
    console.log(id)
  }

  const padsBtn = padsData.map((pad) => {
    return <PadComponent toggle={toggle} id={pad.id} key={pad.id} color={pad.color} on={pad.on}/>
  })

  return(
      <main>
        <div className="pad-container">
          {padsBtn}
        </div>
      </main> 
  )
}