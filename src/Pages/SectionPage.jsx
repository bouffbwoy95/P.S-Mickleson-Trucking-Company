import { useParams, Link } from "react-router-dom";
import { servicesData } from "../data/servicesData"; // Import your new data

export default function SectionPage() {
  const { serviceId } = useParams();
  const content = servicesData[serviceId];

  // Safety check if the URL is wrong
  if (!content) {
    return (
      <div style={{ padding: "150px", textAlign: "center" }}>
        Service not found. <Link to="/">Go Back</Link>
      </div>
    );
  }

  return (
    <main className="service-detail-page">
      <section
        className="service-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${content.image})`,
        }}
      >
        {/* <Link to="/" className="back-link">
          ← Back to Overview
        </Link> */}
        <span className="service-tag">{content.tag}</span>
        <h1>{content.title}</h1>
      </section>

      <section className="service-body">
        <div className="content-grid">
          <div className="main-text">
            <h2>Reliable Shipping Solutions</h2>
            <p className="lead-text">{content.description}</p>
            <p>{content.fullWriteUp}</p>
          </div>

          <div className="features-sidebar">
            <h3>Key Advantages</h3>
            <ul>
              {content.features.map((feature, index) => (
                <li key={index}>✅ {feature}</li>
              ))}
            </ul>
            <Link to="/book-quote" className="cta-btn-link">
              <button className="contact-btn">Request Service Quote</button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
