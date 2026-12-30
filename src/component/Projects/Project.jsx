import React from 'react'
import Card from"../Card/Card"
import './Project.css'
import va from "../../assets/va.png"

function Project() {
  return (
    <div id="projects">
        <h1 id='para'> 6+ month experience in projects</h1>
        <div className="slider">
<Card title= " world on wheels "/>
<Card title="virtial assistent" image={va}/>
<Card title= "Ai medical app"/>
 <Card title= " wheather app"/>
        </div>
    </div>
  )
}

export default Project
