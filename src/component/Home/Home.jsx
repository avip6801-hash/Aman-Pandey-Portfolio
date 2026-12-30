import React from 'react'
import './Home.css'
import man from  "../../assets/man.png"
import {TypingEffect} from "react-typing-effect"

function Home() {
  return (
    <div id="home">
       <div className="lefthome">
        <div className="homedetails">
          <div className="line1">  i'm</div>
          <div className="line2"> Aman pandey</div>
          <div className="line3"> Web developer </div>
            <button> Hire me </button>
        </div>

       </div>

       <div className="righthome">
        <img src={man} alt=" " />
        
       </div>
    </div>
  )
}

export default Home
