// import React from "react";
// import "./Reviews.css";


// export default function Reviews() {
// return (
// <section className="page reviews">
// <h2>Customer Reviews </h2>
// <div className="review-card"> Amazing coffee & service!</div>
// <div className="review-card"> Cozy place, loved it </div>
// </section>
// );
// }
import React from "react";
import "./Reviews.css";

function Reviews() {
  const reviews = [
    "Amazing coffee & service!",
    "Cozy place, loved it",
    "Friendly staff and great ambiance!",
    "Best espresso in town!"
  ];

  return (
    <section className="page reviews">
      <h2>Customer Reviews</h2>
      {reviews.map((review, index) => (
        <div key={index} className="review-card">
          {review}
        </div>
      ))}
    </section>
  );
}

export default Reviews;