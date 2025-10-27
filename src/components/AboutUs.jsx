import React from "react";
import "./AboutUs.css";
import founderImg from "../assets/founder.png"; // Update path if needed

const AboutUs = () => {
  return (
    <section id="about" className="aboutus">
      <div className="aboutus-card">
        {/* LEFT SECTION */}
        <div className="aboutus-left">
          <span className="expertise">★ DECADE OF EXPERTISE</span>
          <h1>
            About <span className="highlight">USHMA</span> &<br />
            <span className="founder-text">Our Founder</span>
          </h1>

          <img src={founderImg} alt="Founder" className="aboutus-img" />
        </div>

        {/* RIGHT SECTION */}
        <div className="aboutus-right">
          <p>
            USHMA is a Zoho-focused consulting firm helping businesses automate
            operations, reduce manual work, and scale smarter. Founded in 2021
            by Pulkit Om Gupta, a seasoned entrepreneur with over 15 years of
            experience at the crossroads of finance and technology, USHMA
            specializes in Zoho Finance (Books, Inventory, Payroll), CRM,
            E-commerce integration, and end-to-end Zoho implementation,
            customization, and training.
          </p>

          <p>
            Pulkit, an economics graduate with a management degree from SP Jain,
            Mumbai, launched USHMA out of a passion for helping businesses grow
            through digital transformation. As a certified Zoho Books Trainer,
            he has delivered corporate and individual training across India, the
            UAE, and the USA, empowering teams in industries ranging from retail
            and e-commerce to healthcare, fintech, and manufacturing.
          </p>

          <p>
            Our remote-first team is built on values of integrity,
            problem-solving, commitment, and client satisfaction. With a growing
            portfolio of successful implementations across global markets, we
            don’t just deliver Zoho solutions — we partner with our clients to
            solve real-world business challenges and support sustainable growth.
          </p>

          <p>
            Whether you’re starting your automation journey or scaling with
            Zoho, we’re here as your trusted ally in transformation — every step
            of the way.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
