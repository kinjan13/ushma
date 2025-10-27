import React from "react";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Left Section */}
        <div className="contact-left">
          <span className="contact-tag">START YOUR JOURNEY</span>
          <h1>
            Let’s Transform Your <br /> Business with{" "}
            <span className="highlight">Zoho</span>
          </h1>

          <img src="/images/contact.png" alt="Contact" className="contact-image" />
        </div>

        {/* Right Form Section */}
        <form className="contact-form">
          <label>Company Name</label>
          <input type="text" placeholder="Enter your company name" required />

          <label>Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Phone</label>
          <input type="tel" placeholder="Enter your phone number" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Select Your Preferred Product</label>
          <select>
            <option>Zoho Books</option>
            <option>Zoho CRM</option>
            <option>Zoho Projects</option>
            <option>Zoho Mail</option>
          </select>

          <label>Please specify your requirement</label>
          <textarea rows="4" placeholder="Write your message here..."></textarea>

          <button type="submit" className="send-btn">Send</button>
        </form>
      </div>


      
    </section>



  );
};

export default ContactUs;
