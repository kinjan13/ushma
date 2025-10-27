// src/components/Reviews.jsx
import React, { useState } from "react";
import "./Reviews.css";

const reviews = [
  {
    id: 1,
    logo: "/images/cricketershop.jpg",
    quote:
      "USHMA has been a reliable and efficient partner! Their team is proactive, solutions are practical, and the support has been exceptional throughout. We’ve seen real improvement in how we operate.",
    name: "Nitish Bhagat",
    title: "Managing Director | Cricketershop",
    img: "/images/nitish.jpg",
  },
  {
    id: 2,
    logo: "/images/ai-hosting-hub.png",
    quote:
      "It has been a delight working with USHMA – from patiently understanding our problem statement right at the outset to advising on the most appropriate solutions and providing stress-free ongoing support.",
    name: "Manoj Monga",
    title: "Founder & CEO | Stackd",
    img: "/images/manoj.jpg",
  },
  {
    id: 3,
    logo: "/images/lusso-vita.png",
    quote:
      "We have been collaborating with USHMA for an extended period. Their ongoing consultancy and immediate problem-solving capabilities have facilitated a seamless operation flow within our organization.",
    name: "Rajat Harlalka",
    title: "Owner | Lussovita",
    img: "/images/rajat.jpg",
  },
];

// ✅ FAQ Data
const faqs = [
  {
    question: "How strong is Zoho?",
    answer:
      "Zoho is one of the world’s leading SaaS companies with 90+ million users and 50+ integrated business apps.",
  },
  {
    question: "Do you integrate Zoho with other tools?",
    answer:
      "Yes, we integrate Zoho with Google Workspace, Microsoft 365, Shopify, and more to ensure smooth workflows.",
  },
  {
    question: "How secure are Zoho Applications?",
    answer:
      "Zoho ensures enterprise-grade security with encryption, MFA, and full GDPR compliance.",
  },
  {
    question: "Is USHMA a reliable partner of Zoho?",
    answer:
      "Yes, USHMA is a certified Zoho Partner with years of experience in implementations and custom solutions.",
  },
  {
    question: "Do you offer workflow automation in Zoho?",
    answer:
      "Absolutely! We automate repetitive tasks using Zoho Flow, Creator, and Deluge scripting.",
  },
];

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* ✅ Existing Review Section (unchanged) */}
      <section id="reviews" className="reviews-section">
        <div className="reviews-header">
          <span className="tag">★ USER REVIEWS</span>
          <h1>
            Real success stories powered by{" "}
            <span className="highlight">Zoho solutions</span>
          </h1>
        </div>

        <div className="reviews-container">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <img src={review.logo} alt={review.name} className="review-logo" />
              <p className="review-quote">“{review.quote}”</p>
              <div className="review-footer">
                <img src={review.img} alt={review.name} className="reviewer-img" />
                <div>
                  <h3>{review.name}</h3>
                  <p>{review.title}</p>
                </div>
                <span className="quote-icon">❝</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-header">
          <span className="faq-tag">★ FIND YOUR SOLUTIONS</span>
          <h1>
            Need Help? <br /> We've Got <span className="highlight">Answers</span>
          </h1>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <span className="faq-toggle">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Reviews;
