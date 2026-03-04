import { Link } from "react-router-dom";
import Carousel from "../Components/Carousel";

export default function Home() {
  const sections = [
    {
      id: 1,
      slug: "expedited-freight",
      title: "Expedited Freight Solutions",
      detail:
        "When time is the enemy, we are your strongest ally. Guaranteed on-time delivery for high-priority cargo.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
      tag: "SPEED",
    },
    {
      id: 2,
      slug: "smart-tracking",
      title: "Nationwide Smart-Tracking",
      detail:
        "Know exactly where your assets are with 24/7 real-time GPS telemetry and instant digital arrival alerts.",
      image:
        "https://images.unsplash.com/photo-1692681157014-2f7ee75c0ea0?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      tag: "TECH",
    },
    {
      id: 3,
      slug: "fleet-advantage",
      title: "The Mickleson Fleet Advantage",
      detail:
        "Our modern fleet is equipped with high-efficiency engines, reducing carbon footprints while increasing reliability.",
      image:
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800",
      tag: "FLEET",
    },
  ];

  return (
    <main className="home-container">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="overlay"></div>
        <div className="hero-content">
          <h2>
            RELIABLE LOGISTICS <br /> SOLUTIONS.
          </h2>
          <p>
            P.S Mickleson Trucking Company provides top-tier transportation and
            supply chain management across North America.
          </p>
          <Link to="/contact" className="cta-button">
            Contact Us
          </Link>
        </div>
      </section>

      <Carousel />

      {/* 2. INSIGHTS SECTION (Now second) */}
      <section className="insights-section">
        <div className="section-header">
          <span>WHAT WE DO</span>
          <h2>Industry Leading Logistics</h2>
        </div>

        <div className="insights-grid">
          {sections.map((item) => (
            <div key={item.id} className="insight-card">
              <div className="card-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="card-body">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <Link to={`/services/${item.slug}`} className="read-more">
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. STATS BAR (Now at the bottom) */}
      <section className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">2.5M+</span>
          <span className="stat-label">Miles Driven Yearly</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">48</span>
          <span className="stat-label">States Covered</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">99.9%</span>
          <span className="stat-label">On-Time Delivery</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Dispatch Support</span>
        </div>
      </section>
    </main>
  );
}
