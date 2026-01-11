import React, { useEffect } from "react";
import "./About.css";
import team1 from "../../Assets/saloonIMG/tools.jpg"; // replace with your images
import team2 from "../../Assets/saloonIMG/tools.jpg";
import team3 from "../../Assets/saloonIMG/tools.jpg";

export default function About() {
  useEffect(() => {
    document.body.classList.add("about-page");
    return () => document.body.classList.remove("about-page");
  }, []);

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>Welcome to Sibz Glamour</h1>
        <p>Your ultimate destination for beauty, style, and confidence.</p>
      </section>

      {/* Mission, Vision, Values */}
     {/* Mission, Vision, Values */}
<section className="about-cards">
  <div className="card">
    <div className="icon">🎯</div>
    <h2>Our Mission</h2>
    <p>To empower every client with beauty, confidence, and a touch of glamour.</p>
  </div>
  <div className="card">
    <div className="icon">🌟</div>
    <h2>Our Vision</h2>
    <p>To be the go-to salon for style and self-expression in the city.</p>
  </div>
  <div className="card">
    <div className="icon">💖</div>
    <h2>Our Values</h2>
    <p>Creativity, Professionalism, and Personalized Care in every service.</p>
  </div>
</section>


      {/* Meet the Team */}
      <section className="about-team">
        <h2>Meet Our Talented Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src={team1} alt="Stylist 1" />
            <h3>Sibz</h3>
            <p>Lead Stylist & Color Specialist</p>
          </div>
          <div className="team-member">
            <img src={team2} alt="Stylist 2" />
            <h3>Khaddy</h3>
            <p>Makeup Artist & Skin Expert</p>
          </div>
          <div className="team-member">
            <img src={team3} alt="Stylist 3" />
            <h3>Little Ma</h3>
            <p>Hair Stylist & Braiding Specialist</p>
          </div>
        </div>
      </section>

      {/* Closing Quote */}
      <section className="about-quote">
        <p>"Beauty is not just what you see, it's how you feel. Step into Sibz Glamour and shine!"</p>
      </section>
    </div>
  );
}
