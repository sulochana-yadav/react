// // src/Menu.js
// import React from 'react';
// import './Menu.css';
//  // optional: for styling
// import expresso from './expresso.jpg';
// import cappuccino from './cappuccino.jpg';
// import latte from './latte.jpg';
// import cookies from './cookies.jpg';
// import muffin from './muffin.jpg';
// import americano from './americano.jpg';
// import sandwich from './sandwich.jpg';
// import croissant from './croissant.jpg';
// import black from './black.jpg';
// import cold from './cold.jpg';

// function Menu() {
//   return (
//     <div className="menu-page">
//       <h1>Our Menu</h1>
//       <div className="menu-items">
//         <div className="menu-item">
//           <img src={expresso} alt="Espresso" />
//           <h3>Espresso</h3>
//           <h3>₹200</h3>
//           <p>Strong and bold coffee.</p>
//         </div>

//         <div className="menu-item">
//           <img src={cappuccino} alt="Cappuccino" />
//           <h3>Cappuccino</h3>
//           <h3>₹250</h3>
//           <p>Espresso with steamed milk and foam.</p>
//         </div>

//         <div className="menu-item">
//           <img src={latte} alt="Latte" />
//           <h3>Latte</h3>
//           <h3>₹250</h3>
//           <p>Soft espresso with lots of milk.</p>
//         </div>

//         <div className="menu-item">
//           <img src={cookies} alt="Cookies" />
//           <h3>Cookies</h3>
//           <h3>₹220</h3>

//           <p>Freshly baked chocolate chip cookies.</p>
//         </div>
//         <div className="menu-item">
//           <img src={muffin} alt="muffin" />
//           <h3>muffin</h3>
//           <h3>₹230</h3>
//           <p>Soft and fluffy muffins milk and foam.</p>
//         </div>
//         <div className="menu-item">
//           <img src={americano} alt="americano" />
//           <h3>americano</h3>
//           <h3>₹200</h3>
//           <p>Espresso with hot water</p>
//         </div>
//         <div className="menu-item">
//           <img src={sandwich} alt="sandwich" />
//           <h3>sandwich</h3>
//           <h3>₹180</h3>
//           <p>Freshly made sandwich with veggies and cheese.</p>
//         </div>
//         <div className="menu-item">
//           <img src={croissant} alt="croissant" />
//           <h3>croissant</h3>
//           <h3>₹100</h3>
//           <p>Buttery and flaky croissant.</p>
//         </div>
//         <div className="menu-item">
//           <img src={black} alt="black" />
//           <h3>black</h3>
//           <h3>₹120</h3>
//           <p>Pure and strong black coffee.</p>
//         </div>
//         <div className="menu-item">
//           <img src={cold} alt="cold" />
//           <h3>cold coffee</h3>
//           <h3>₹150</h3>
//           <p>Chilled coffee with ice.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Menu;
// src/Menu.js
// src/Menu.js
import React, { useContext } from "react";
import "./Menu.css";
import { CartContext } from "./CartContext";

import expresso from "./expresso.jpg";
import cappuccino from "./cappuccino.jpg";
import latte from "./latte.jpg";
import cookies from "./cookies.jpg";
import muffin from "./muffin.jpg";
import americano from "./americano.jpg";
import sandwich from "./sandwich.jpg";
import croissant from "./croissant.jpg";
import black from "./black.jpg";
import cold from "./cold.jpg";

function Menu() {
  const { addToCart } = useContext(CartContext);

  const menuItems = [
    { name: "Espresso", price: 200, img: expresso, desc: "Strong and bold coffee." },
    { name: "Cappuccino", price: 250, img: cappuccino, desc: "Espresso with steamed milk and foam." },
    { name: "Latte", price: 250, img: latte, desc: "Soft espresso with lots of milk." },
    { name: "Cookies", price: 220, img: cookies, desc: "Freshly baked chocolate chip cookies." },
    { name: "Muffin", price: 230, img: muffin, desc: "Soft and fluffy muffins milk and foam." },
    { name: "Americano", price: 200, img: americano, desc: "Espresso with hot water." },
    { name: "Sandwich", price: 180, img: sandwich, desc: "Freshly made sandwich with veggies and cheese." },
    { name: "Croissant", price: 100, img: croissant, desc: "Buttery and flaky croissant." },
    { name: "Black", price: 120, img: black, desc: "Pure and strong black coffee." },
    { name: "Cold Coffee", price: 150, img: cold, desc: "Chilled coffee with ice." },
  ];

  return (
    <div className="menu-page">
      <h1>Our Menu</h1>
      <div className="menu-items">
        {menuItems.map((item, index) => (
          <div className="menu-item" key={index}>
            <img src={item.img} alt={item.name} className="menu-img" />
            <h3>{item.name}</h3>
            <h3>₹{item.price}</h3>
            <p>{item.desc}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
