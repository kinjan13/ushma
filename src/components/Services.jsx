import React from "react";
import "./Services.css";
import serviceImg from "../assets/service-img.jpg";
import serviceImg2 from "../assets/service-img2.jpg";
import financeImg from "../assets/finance.jpg";
import marketingImg from "../assets/marketing.jpg";
import hrImg from "../assets/hr.jpg";

const Services = () => {
  return (
    <section id="services" className="services-section">
      {/* Header */}
      <div className="services-header">
        <span className="tag">★ SOLUTIONS THAT SCALE</span>
        <h1>
          Our Services to Streamline and Scale{" "}
          <span className="highlight">Your Business</span>
        </h1>
      </div>

      <div className="services-container">
        {/* LEFT COLUMN */}
        <div className="services-column">
          <div className="service-card">
            <h2>Consultation</h2>
            <p>
              Get expert guidance to align Zoho with your goals through
              strategic consulting and personalized solutions for long-term
              business growth.
            </p>
          </div>

          <div className="service-card">
            <img src={serviceImg} alt="Customization" className="service-img" />
            <h2>Customization</h2>
            <p>
              Adapt Zoho to your needs with custom modules, workflows, and
              automation for a seamless and personalized user experience.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="services-column">
          <div className="service-card">
            <h2>Implementation</h2>
            <p>
              Ensure smooth Zoho setup with expert-led implementation tailored
              to your workflows, reducing risks and boosting operational
              efficiency.
            </p>
            <img src={serviceImg2} alt="Training" className="service-img" />
          </div>

          <div className="service-card">
            
            <h2>Training</h2>
            <p>
              Master Zoho with hands-on training programs designed for all
              levels, helping you boost productivity through real-world
              learning.
            </p>
          </div>
        </div>
      </div>

      {/* ---------------- NEW SECTION BELOW HEADER ---------------- */}
      <div className="optimize-section">
        <span className="tag">★ EFFICIENCY ACROSS DEPARTMENTS</span>
        <h2>
          Automate and Optimize Core <br />
          Business Functions with <span className="highlight">Zoho</span>
        </h2>

        <div className="optimize-grid">
          {/* 01 Finance Automation */}
          <div className="optimize-card">
            <div className="optimize-text">
              <h3>01 Finance Automation</h3>
              <p>
                We streamline invoicing, accounting, and financial reporting,
                enabling businesses to manage finances with precision and ease,
                ultimately saving time and reducing errors.
              </p>
              <ul>
                <li>Automate invoicing and reduce manual data entry</li>
                <li>Improve financial reporting accuracy</li>
                <li>Ensure seamless integration with existing systems</li>
              </ul>
              <div className="optimize-icons">
                <img src="/icons/books.png" alt="Zoho Books" />
                <img src="/icons/inventory.png" alt="Zoho Inventory" />
                <img src="/icons/expense.png" alt="Zoho Expense" />
              </div>
            </div>
            <img
              src={financeImg}
              alt="Finance Automation"
              className="optimize-img"
            />
          </div>

          {/* 02 Sales & Marketing */}
          <div className="optimize-card reverse">
            <div className="optimize-text">
              <h3>02 Sales & Marketing</h3>
              <p>
                We help businesses optimize sales pipelines, automate campaigns,
                and improve customer engagement through Zoho's powerful tools.
              </p>
              <ul>
                <li>Automate email marketing & lead nurturing</li>
                <li>Optimize sales pipelines</li>
                <li>Boost marketing ROI</li>
              </ul>
              <div className="optimize-icons">
                <img src="/icons/bigin.png" alt="Zoho Bigin" />
                <img src="/icons/crm.png" alt="Zoho CRM" />
                <img src="/icons/campaigns.png" alt="Zoho Campaigns" />
              </div>
            </div>

            <img
              src={marketingImg}
              alt="Sales & Marketing"
              className="optimize-img"
            />
          </div>

          {/* 03 HR Operations */}
          <div className="optimize-card">
            <div className="optimize-text">
              <h3>03 HR Operations</h3>
              <p>
                We automate HR tasks like recruitment, payroll, and performance
                tracking, simplifying workforce management and improving
                efficiency.
              </p>
              <ul>
                <li>Streamline recruitment and onboarding</li>
                <li>Automate payroll and compliance tasks</li>
                <li>Improve performance tracking</li>
              </ul>
              <div className="optimize-icons">
                <img src="/icons/people.png" alt="Zoho People" />
                <img src="/icons/recruit.png" alt="Zoho Recruit" />
              </div>
            </div>
            <img src={hrImg} alt="HR Operations" className="optimize-img" />
          </div>



          {/* 04 Customer Support */}
          <div className="optimize-card reverse">
            <div className="optimize-text">
              <h3> 04 Customer Support</h3>
              <p>
                Our Zoho solutions empower customer support teams with automated ticketing, faster response times, and improved service delivery, ensuring excellent customer experiences every time.
              </p>
              <ul>
                <li>Automate ticketing and prioritize customer issues</li>
                <li>Accelerate response times and improve service levels</li>
                <li>Gain deeper insights with support analytics</li>
              </ul>
              <div className="optimize-icons">
                <img src="/icons/bigin.png" alt="Zoho Bigin" />
                <img src="/icons/crm.png" alt="Zoho CRM" />
                <img src="/icons/campaigns.png" alt="Zoho Campaigns" />
              </div>
            </div>
            <img src={hrImg} alt="HR Operations" className="optimize-img" />

            
          </div>

          {/* 05 Business Intelligence */}
          <div className="optimize-card">
            <div className="optimize-text">
              <h3>05 Business Intelligence</h3>
              <p>
                USHMA empowers your business with data-driven insights, enabling smarter decisions, streamlined operations, and measurable growth using Zoho’s analytics tools.
              </p>
              <ul>
                <li>Transform raw data into actionable dashboards and reports</li>
                <li>Monitor KPIs in real time for agile decision-making</li>
                <li>Forecast trends and uncover new business opportunities</li>
              </ul>
              <div className="optimize-icons">
                <img src="/icons/people.png" alt="Zoho People" />
                <img src="/icons/recruit.png" alt="Zoho Recruit" />
              </div>
            </div>
            
            <img
              src={marketingImg}
              alt="Sales & Marketing"
              className="optimize-img"
            />
          </div>

          


           {/* 06 Custom Application */}
          <div className="optimize-card reverse">
            <div className="optimize-text">
              <h3> 06 Custom Application</h3>
              <p>
                USHMA designs and builds tailored applications using Zoho Creator, streamlining your unique workflows and solving business-specific challenges with precision and efficiency.
              </p>
              <ul>
                <li>Develop scalable apps that match your exact business needs</li>
                <li>Automate complex processes and reduce manual work</li>
                <li>Integrate seamlessly with your existing Zoho and third-party tools</li>
              </ul>
              <div className="optimize-icons">
                <img src="/icons/bigin.png" alt="Zoho Bigin" />
                <img src="/icons/crm.png" alt="Zoho CRM" />
                <img src="/icons/campaigns.png" alt="Zoho Campaigns" />
              </div>
            </div>

            <img
              src={marketingImg}
              alt="Sales & Marketing"
              className="optimize-img"
            />
          </div>
        </div>
      </div>


      {/* ---------- Trusted Brands Section ---------- */}
     <section className="trusted-section">
  <div className="trusted-content">
    <span className="trusted-tag">★ TRUSTED BRANDS</span>
    <h1>
      Trusted by Forward Thinking Brands{" "}
      <span className="highlight">Worldwide</span>
    </h1>
    <p>
      From startups to enterprises, our clients rely on USHMA to deliver impactful Zoho
      solutions that simplify operations and fuel business growth.
    </p>
  </div>

  <div className="trusted-logos-wrapper">
    <div className="trusted-logos-wrapper">
  <div className="trusted-logos">
    <img src="/images/lusso-vita.png" alt="Lusso Vita" />
    <img src="/images/ai-hosting-hub.png" alt="AI Hosting Hub" />
    <img src="/images/lusso-vita.png" alt="Lusso Vita" />
    <img src="/images/ai-hosting-hub.png" alt="AI Hosting Hub" />
    <img src="/images/lusso-vita.png" alt="Lusso Vita" />
    <img src="/images/ai-hosting-hub.png" alt="AI Hosting Hub" />

    {/* Duplicate for smooth looping */}
    <img src="/images/lusso-vita.png" alt="Lusso Vita" />
    <img src="/images/ai-hosting-hub.png" alt="AI Hosting Hub" />
    <img src="/images/lusso-vita.png" alt="Lusso Vita" />
    <img src="/images/ai-hosting-hub.png" alt="AI Hosting Hub" />
  </div>
</div>

  </div>
</section>

    </section>



  );
};

export default Services;
