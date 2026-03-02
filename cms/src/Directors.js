import "./Directors.css";

import director1 from "./director1.jpg";
import director2 from "./director2.jpeg";
import director6 from "./director6.jpeg";

function Directors() {
  return (
    <div className="page">
      <h1>Our Team</h1>

      <div className="team-container">

        <div className="team-card">
          <img src={director1} alt="Sulochana" />
          <h3>Sulochana</h3>
          <p className="role">Founder & Managing Director</p>
          <p>Leads vision, quality, and customer experience.</p>
        </div>

        <div className="team-card">
          <img src={director2} alt="Hari Prakash Raju" />
          <h3>Hari Prakash Raju </h3>
          <p className="role">Operations Manager</p>
          <p>Manages daily operations and staff coordination.</p>
        </div>

        <div className="team-card">
          <img src={director6} alt="Anusha" />
          <h3>Anusha</h3>
          <p className="role">Head Barista</p>
          <p>Expert in specialty coffee and brewing techniques.</p>
        </div>

      </div>
    </div>
  );
}

export default Directors;
