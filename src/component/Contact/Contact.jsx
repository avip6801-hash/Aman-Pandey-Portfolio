import React from 'react'
import './Contact.css'
import con from "../../assets/contact.png"

function Contact() {
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={con} alt="" />

      </div>

      <div className="rightcontact">
        <form action="https://formspree.io/f/xyejlqjb" method='post'>
          <input  name = "username" type="text" placeholder='Name' /> 
          <input type=" email" name = "email " placeholder='email' />
          <textarea name="message" id="textarea" placeholder='meassage me '></textarea>
          <input type="Submit" id='btn' value="submit" />

       </form>
      </div>

    </div>
  )
}

export default Contact
