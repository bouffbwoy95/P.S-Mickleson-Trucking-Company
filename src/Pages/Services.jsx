import React from "react";
import { Link } from "react-router-dom";

export default function Services() {
  const serviceList = [
    {
      title: "Full Truckload (FTL)",
      desc: "Dedicated capacity for your largest shipments. We provide high-priority transit for dry van and temperature-controlled freight across the lower 48 states.",
      icon: "🚛",
    },
    {
      title: "Regional Hauling",
      desc: "Specialized routes throughout the Southeast. Our Summerville-based fleet ensures rapid turnarounds and reliable daily capacity for local supply chains.",
      icon: "📍",
    },
    {
      title: "Expedited Freight",
      desc: "When time is the only factor. Our 24/7 dispatch team monitors your high-value cargo in real-time to ensure zero-delay delivery.",
      icon: "⚡",
    },
    {
      title: "Supply Chain Solutions",
      desc: "Beyond the truck. We offer strategic guidance on lane optimization and logistics management to reduce your overhead and improve efficiency.",
      icon: "🌐",
    },
  ];

  return (
    <main className="services-page">
      {/* SECTION 1: SERVICES HERO */}
      <section className="services-hero">
        <div className="hero-overlay-text">
          <span className="eyebrow">Solutions & Capabilities</span>
          <h1>Precision Logistics</h1>
          <p>
            Moving freight with 99.9% on-time reliability across North America.
          </p>
        </div>
      </section>

      {/* SECTION 2: THE SERVICE GRID */}
      <section className="services-grid-section">
        <div className="container">
          <div className="grid-header">
            <h2>Our Core Competencies</h2>
            <div className="gold-accent-line"></div>
          </div>

          <div className="services-grid">
            {serviceList.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link to="/contact" className="service-link">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: CTA BAR */}
      <section className="services-cta">
        <h2>Ready to optimize your supply chain?</h2>

        <Link to="/book-quote" className="gold-pill-btn">
          Request A Quote
        </Link>
      </section>
    </main>
  );
}
