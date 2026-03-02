// import React from "react";
// import "./Offers.css";


// function Offers() {
// return (
// <section className="page offers">
// <h2>Special Offers </h2>
// <div className="offer-card"> Espresso + Cookie - ₹120</div>
// <div className="offer-card"> Cappuccino + Croissant - ₹180</div>
// </section>
// );
// }
// export default Offers;
import React from "react";
import "./Offers.css";

function Offers() {
  return (
    <section className="page offers">
      <h2>Special Offers</h2>
      <div className="offers-container">
        <div className="offer-card">
          <h3>Espresso + Cookie</h3>
          <p>Only ₹120</p>
        </div>
        <div className="offer-card">
          <h3>Cappuccino + Croissant</h3>
          <p>Only ₹180</p>
        </div>
      </div>
    </section>
  );
}

export default Offers;