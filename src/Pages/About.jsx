import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="about-page">
      {/* SECTION 1: HERO WITH IMAGE OVERLAY */}
      <section className="about-hero-overlay">
        <div className="hero-text-box">
          <span className="eyebrow">P.S MICKLESON LOGISTICS</span>
          <h1>Who We Are</h1>
          <p className="hero-subtitle">
            A premium logistics partner that adapts, innovates, and grows
            alongside our customers.
          </p>
          <Link to="/contact" className="gold-pill-btn">
            Contact Us <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* SECTION 2: DETAILED STORY */}
      <section className="about-details">
        <div className="details-container">
          <div className="details-header">
            <h2>Reliable Solutions for a Modern World</h2>
            <div className="gold-divider"></div>
          </div>

          <div className="details-content">
            <div className="text-side">
              <p>
                P.S Mickleson combines the personalized service of a small
                company with the resources and capital needed to help your
                business scale and grow. Our team blends boots-on-the-ground
                insight with forward-thinking strategies to support long-term,
                scalable logistics partnerships across North America.
              </p>
              <p>
                Whether you’re shipping regionally or moving containers inland,
                we provide dependable service and strategic guidance at every
                turn. We pride ourselves on our 24/7 accessibility, ensuring
                that no matter the time zone or the deadline, P.S Mickleson is
                moving for you.
              </p>
            </div>

            <div className="image-side">
              {/* This image gets the 'floating box' effect from the Harbor screenshot */}
              <div className="image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200"
                  alt="Trucking Operations"
                />
                <div className="experience-tag">
                  <strong>24/7</strong>
                  <span>Operational Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
