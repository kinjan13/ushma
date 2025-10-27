import React from "react";
import "./Home.css";

import zohoImg from "../assets/zoho-partners.png";
import team1 from "../assets/team1.jpg";
import team2 from "../assets/team2.jpg";
import team3 from "../assets/team3.jpg";

const Home = () => {
  return (
    <section id="home" className="home">
      {/* Left Content */}
      <div className="home-left">
        <div className="tag">SMART WORKFLOW AUTOMATION</div>

        <h1>
          Your Trusted Zoho Partner For{" "}
          <span className="highlight">Business Workflow Automation</span>
        </h1>

        <p>
          We provide tailored Zoho solutions that streamline operations,
          reduce manual work, and accelerate intelligent business growth
          across all departments.
        </p>

       <button
  className="cta"
  onClick={() => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }}
>
  Book Your Consultation
</button>
      </div>

      {/* Right Carousel Section */}
      <div className="home-right">
        <div className="carousel">
          <div className="carousel-track">
            <img src={team1} alt="Team 1" />
            <img src={team2} alt="Team 2" />
            <img src={team3} alt="Team 3" />
            {/* Duplicate for infinite scroll */}
            <img src={team1} alt="Team 1 duplicate" />
            <img src={team2} alt="Team 2 duplicate" />
            <img src={team3} alt="Team 3 duplicate" />
          </div>
        </div>

        <img src={zohoImg} alt="Zoho Partners" className="home-img-large" />
      </div>
    </section>
  );
};

export default Home;
