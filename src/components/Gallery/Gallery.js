import React from "react";
import "./Gallery.css";

import hair4 from "../../Assets/saloonIMG/hair4.jpg"; 
import braid001 from "../../Assets/saloonIMG/braid001.jpg";
import braid002 from "../../Assets/saloonIMG/braid002.jpg";
import braid003 from "../../Assets/saloonIMG/braid003.jpg";
import braid004 from "../../Assets/saloonIMG/braid004.jpg";
import african001 from "../../Assets/saloonIMG/african001.jpg";
import makeup002 from "../../Assets/saloonIMG/makeup002.jpg";
import makeup003 from "../../Assets/saloonIMG/makeup003.jpg";
import makeup004 from "../../Assets/saloonIMG/makeup004.jpg";
import makeup005 from "../../Assets/saloonIMG/makeup005.jpg";
import men001 from "../../Assets/saloonIMG/men001.jpg";
import menhair002 from "../../Assets/saloonIMG/menhair002.jpg";
import menhair003 from "../../Assets/saloonIMG/menhair003.jpg";
import menhair005 from "../../Assets/saloonIMG/menhair005.jpg";
import nail001 from "../../Assets/saloonIMG/nail001.jpg";
import nail002 from "../../Assets/saloonIMG/nail002.jpg";
import nail003 from "../../Assets/saloonIMG/nail003.jpg";
import nail004 from "../../Assets/saloonIMG/nail004.jpg";

export default function Gallery() {
  return (
    <div className="gallery-container">
      {/* Braids Section */}
      <section className="gallery-section">
        <h2 className="section-title">Braids</h2>
        <div className="cards-grid">
          <div className="card">
            <img src={braid001} alt="Hair Styling" />
            <h3>Hair Styling</h3>
            <p>Trendy cuts, coloring, and styling by our expert stylists.</p>
          </div>

          <div className="card">
            <img src={braid003} alt="Hair Styling" />
            <h3>Hair Styling</h3>
            <p>Trendy cuts, coloring, and styling by our expert stylists.</p>
          </div>

          <div className="card">
            <img src={braid004} alt="Hair Styling" />
            <h3>Hair Styling</h3>
            <p>Trendy cuts, coloring, and styling by our expert stylists.</p>
          </div>

          <div className="card">
            <img src={hair4} alt="Hair Styling" />
            <h3>Hair Styling</h3>
            <p>Trendy cuts, coloring, and styling by our expert stylists.</p>
          </div>
        </div>
      </section>

      {/* African Section */}
      <section className="gallery-section">
        <h2 className="section-title">African Hairstyles</h2>
        <div className="cards-grid">
          <div className="card">
            <img src={braid002} alt="African Style" />
            <h3>African Style</h3>
            <p>Beautiful protective hairstyles for all occasions.</p>
          </div>

          <div className="card">
            <img src={african001} alt="African Style" />
            <h3>African Style</h3>
            <p>Beautiful protective hairstyles for all occasions.</p>
          </div>

          <div className="card">
            <img src={african001} alt="African Style" />
            <h3>African Style</h3>
            <p>Beautiful protective hairstyles for all occasions.</p>
          </div>

          <div className="card">
            <img src={hair4} alt="African Style" />
            <h3>African Style</h3>
            <p>Beautiful protective hairstyles for all occasions.</p>
          </div>
        </div>
      </section>

      {/* Men Hairstyles */}
      <section className="gallery-section">
        <h2 className="section-title">Men Hairstyles</h2>
        <div className="cards-grid">
          <div className="card">
            <img src={men001} alt="Men Style" />
            <h3>Men Style</h3>
            <p>Fresh fades, lineups, and modern men grooming.</p>
          </div>

          <div className="card">
            <img src={menhair002} alt="Men Style" />
            <h3>Men Style</h3>
            <p>Fresh fades, lineups, and modern men grooming.</p>
          </div>

          <div className="card">
            <img src={menhair003} alt="Men Style" />
            <h3>Men Style</h3>
            <p>Fresh fades, lineups, and modern men grooming.</p>
          </div>

          <div className="card">
            <img src={menhair005} alt="Men Style" />
            <h3>Men Style</h3>
            <p>Fresh fades, lineups, and modern men grooming.</p>
          </div>
        </div>
      </section>

      {/* Nails */}
      <section className="gallery-section">
        <h2 className="section-title">Nails</h2>
        <div className="cards-grid">
          <div className="card">
            <img src={nail001} alt="Nail Art" />
            <h3>Nail Art</h3>
            <p>Premium nail care and stunning designs.</p>
          </div>

          <div className="card">
            <img src={nail002} alt="Nail Art" />
            <h3>Nail Art</h3>
            <p>Premium nail care and stunning designs.</p>
          </div>

          <div className="card">
            <img src={nail003} alt="Nail Art" />
            <h3>Nail Art</h3>
            <p>Premium nail care and stunning designs.</p>
          </div>

          <div className="card">
            <img src={nail004} alt="Nail Art" />
            <h3>Nail Art</h3>
            <p>Premium nail care and stunning designs.</p>
          </div>
        </div>
      </section>

      {/* Makeup */}
      <section className="gallery-section">
        <h2 className="section-title">Makeup</h2>
        <div className="cards-grid">
          <div className="card">
            <img src={makeup002} alt="Makeup" />
            <h3>Makeup</h3>
            <p>Flawless glam for weddings, events, and everyday beauty.</p>
          </div>

          <div className="card">
            <img src={makeup003} alt="Makeup" />
            <h3>Makeup</h3>
            <p>Flawless glam for weddings, events, and everyday beauty.</p>
          </div>

          <div className="card">
            <img src={makeup004} alt="Makeup" />
            <h3>Makeup</h3>
            <p>Flawless glam for weddings, events, and everyday beauty.</p>
          </div>

          <div className="card">
            <img src={makeup005} alt="Makeup" />
            <h3>Makeup</h3>
            <p>Flawless glam for weddings, events, and everyday beauty.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
