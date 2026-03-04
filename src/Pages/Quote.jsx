import React, { useState } from "react";

export default function Quote() {
  // Status can be: "" (idle), "submitting", "success", or "error"
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mrekqlvd", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  // If the form was successful, show a clean Success Message instead of the form
  if (status === "success") {
    return (
      <main className="quote-page">
        <div className="quote-container success-state">
          <div className="success-icon">✓</div>
          <h2>Quote Request Sent!</h2>
          <p>
            Thank you for reaching out. Our dispatch team has received your
            details and will contact you within 60 minutes.
          </p>
          <button className="submit-quote-btn" onClick={() => setStatus("")}>
            Send Another Request
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="quote-page">
      <div className="quote-container">
        <span className="quote-sub">Partner with P.S Mickleson</span>
        <h2>Request a Freight Quote</h2>
        <p>Complete the details below for a customized logistics plan.</p>

        <form onSubmit={handleSubmit} className="quote-form">
          {/* Honeypot for spam */}
          <input type="text" name="_gotcha" style={{ display: "none" }} />

          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@company.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Origin City/Zip</label>
              <input
                type="text"
                name="origin"
                placeholder="Chicago, IL"
                required
              />
            </div>
            <div className="form-group">
              <label>Destination City/Zip</label>
              <input
                type="text"
                name="destination"
                placeholder="Los Angeles, CA"
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Service Type</label>
            <select name="freightType" required>
              <option value="">Select Freight Category</option>
              <option value="FTL">Full Truckload (FTL)</option>
              <option value="LTL">Less Than Truckload (LTL)</option>
              <option value="Expedited">Expedited / Hot Shot</option>
              <option value="Refrigerated">Refrigerated / Reefer</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Shipment Details</label>
            <textarea
              name="message"
              placeholder="Provide weight, dimensions, etc..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="submit-quote-btn"
            disabled={status === "submitting"}
          >
            {status === "submitting"
              ? "Sending Details..."
              : "Submit Quote Request →"}
          </button>

          {status === "error" && (
            <p className="error-msg">
              Something went wrong. Please try again or call us directly.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
