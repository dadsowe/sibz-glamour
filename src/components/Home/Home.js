import React from "react";
import "./Home.css";
import  { Link }  from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import bg from "../../Assets/saloonIMG/bg.jpg";

import african1 from "../../Assets/saloonIMG/african1.jpg";
import makeup2 from "../../Assets/saloonIMG/makeup2.jpg";
import tools2 from "../../Assets/saloonIMG/tools2.jpg";
import saloon1 from "../../Assets/saloonIMG/saloon1.jpg";
import nails1 from "../../Assets/saloonIMG/nails1.jpg"
import nailproducts from "../../Assets/saloonIMG/nailproducts.jpg"

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="overlay">
          <h1 className="salon-name">Sibz Glamour</h1>
          <p className="tagline">
            <TypeAnimation
              sequence={[
                "Where Beauty Meets Elegance 💅",
                2000,
                "Luxury Hair, Nails & Makeup ✨",
                2000,
                "Confidence Starts Here 💖",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{ display: "inline-block" }}
            />
          </p>
          <button className="book-btn" type="button">
            Book an Appointment
          </button>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro-section">
        <h2>Welcome to Sibz Glamour</h2>
        <p>
          Experience luxury hair, nail, and beauty treatments designed to make
          you feel confident, refreshed, and beautiful.
        </p>
      </section>

      {/* Cards Section */}
      <section className="cards-section">
        <div className="card">
          <img src={african1} alt="Hair Styling" />
          <h3>Hair Styling</h3>
          <p>Trendy cuts, coloring, and styling by our expert stylists.</p>
        </div>

        <div className="card">
          <img src={makeup2} alt="Makeup" />
          <h3>Makeup</h3>
          <p>Perfect your look for any occasion with professional makeup.</p>
        </div>

        <div className="card">
          <img src={tools2} alt="Nail Art" />
          <h3>Nail Art</h3>
          <p>Creative nail designs and treatments to suit your style.</p>
        </div>

        <div className="card">
          <img src={saloon1} alt="Barbing" />
          <h3>Barbing</h3>
          <p>Sharp cuts and fades with a luxurious touch.</p>
        </div>

        <div className="card">
          <img src={nails1} alt="Nails" />
          <h3>Nails</h3>
          <p>Colourful Nails.</p>
        </div>

        <div className="card">
          <img src={nailproducts} alt="Nail Products" />
          <h3>Nail Products</h3>
          <p>State of the art Nail techniques and Products.</p>
        </div>
      </section>

      {/* View Gallery Link */}
      <div className="view-gallery">
  <Link to="/gallery" className="view-gallery-link">
    View Gallery →
  </Link>
</div>
    </div>
  );
}
