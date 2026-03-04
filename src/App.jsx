import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop";
import Header from "./Components/Header";
import Home from "./Pages/Home"; // We will create these next
import Quote from "./Pages/Quote"; // We will create these next
import SectionPage from "./Pages/SectionPage";
import Contact from "./Pages/Contact";
import Footer from "./Components/Footer";
import About from "./Pages/About";
import Services from "./Pages/Services";

function App() {
  return (
    <div className="app-container">
      <ScrollToTop />

      <Header />

      <Routes>
        {/* path="/" is your landing page */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        {/* path="/book-quote" matches the Link in your Header */}
        <Route path="/book-quote" element={<Quote />} />
        <Route path="/services/:serviceId" element={<SectionPage />} />
      </Routes>
      <Footer />

      {/* You can add a Footer component here later */}
    </div>
  );
}

export default App;
