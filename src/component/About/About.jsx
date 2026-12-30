import React from 'react'
import './About.css'
import Card from '../Card/Card'
import full from"../../assets/mern.png"
import java from"../../assets/java.png"
import Dsa from"../../assets/dsa.png"

function About() {
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
        <div className="circle"></div>
        <div className="line"></div>
        <div className="circle"></div>
        <div className="line"></div>
        <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info </h1>
            <ul>
              <li>
                <span>Name</span>: Aman pandey
              </li>
              <li>
                <span>Age</span>: 20
              </li>
              <li>
                <span>Gender</span>: male
              </li>
              <li>
                <span>Language Known</span>: Hindi,English
              </li>
            </ul>
            </div>
            <div className="Education">
            <h1>Education </h1>
            <ul>
              <li>
                <span>Degree</span>: Btech
              </li>
              <li>
                <span>Branch</span>: Computer science & Technology
              </li>
              <li>
                <span>SGPA</span>: 6.9
              </li>
              
            </ul>
            </div>
            <div className="Skill">
            <h1> Skill </h1>
            <ul>
              <li>
                full stack development
              </li>
              <li>
                Java basic 
              </li>
              <li>
                Dsa
              </li>
              
            </ul>
            </div>
          
        </div>
      

      </div>

      <div className="rightabout">
        <Card title = "full stack developer" image={full}/>
        <Card title = "java" image={java}/>
        <Card title = "dsa" image={Dsa}/>


      </div>
       

    </div>
  )
}

export default About
