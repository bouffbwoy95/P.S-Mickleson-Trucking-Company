import React from "react";

export default function Contact() {
  const phoneNumber = "18032382738";
  const email = "PsMickleson@gmail.com";
  const message = "Hello, I need assistance with a shipment.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <main className="contact-page">
      <div className="contact-container">
        <header className="contact-header">
          <span className="contact-sub">Direct Support</span>
          <h1>We're Here for You</h1>
          <p className="contact-description">
            At P.S Mickleson Trucking, we prioritize clear communication.
            Whether you are tracking a high-priority shipment or requesting a
            new freight lane, our logistics team is available 24/7 to assist
            you.
          </p>
        </header>

        <div className="contact-methods">
          {/* WhatsApp Card */}
          <div className="method-card">
            <div className="card-icon wa-icon">💬</div>
            <h3>Quick Chat</h3>
            <p>
              Message our dispatch team instantly for fast updates and real-time
              tracking.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="method-btn whatsapp"
            >
              Message Us
            </a>
          </div>

          {/* Email Card */}
          <div className="method-card">
            <div className="card-icon mail-icon">✉️</div>
            <h3>Official Request</h3>
            <p>
              Send us your RFPs, invoices, or detailed freight inquiries for our
              records.
            </p>
            <a
              href={`mailto:${email}?subject=Freight Inquiry - P.S Mickleson`}
              className="method-btn email"
            >
              Email Our Team <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>

        <footer className="additional-info">
          <div className="info-block">
            <strong>Headquarters</strong>
            <span>Summerville, South Carolina</span>
          </div>
          <div className="info-block">
            <strong>Head Office</strong>
            <span>Frederic, Wisconsin</span>
          </div>
          <div className="info-block">
            <strong>Operations</strong>
            <span>24/7 Dispatch Support</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
