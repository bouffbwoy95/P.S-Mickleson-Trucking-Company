import React, { useState, useEffect } from "react";

const fleetImages = [
  {
    url: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200",
    title: "Regional Freight Excellence",
    desc: "Modern fleet serving the Southeast and beyond.",
  },
  {
    url: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200",
    title: "On-Time Delivery",
    desc: "24/7 dispatch ensuring your cargo never stops moving.",
  },
  {
    url: "https://plus.unsplash.com/premium_photo-1661879449050-069f67e200bd?q=80&w=1122&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Nationwide Logistics",
    desc: "Reliable supply chain solutions across North America.",
  },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // This timer changes the image every 4 seconds
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === fleetImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval); // Cleanup timer when leaving the page
  }, []);

  return (
    <div className="carousel-container">
      {fleetImages.map((image, index) => (
        <div
          key={index}
          className={`carousel-slide ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${image.url})` }}
        >
          <div className="carousel-overlay">
            <div className="carousel-content">
              <h2>{image.title}</h2>
              <p>{image.desc}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Indicators (Dots) */}
      <div className="carousel-dots">
        {fleetImages.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}
