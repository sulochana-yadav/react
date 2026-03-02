// // src/Orders.js
// import React from "react";
// import "./Orders.css";

// function Orders() {
//   // Sample orders
//   const orders = [
//     { name: "Espresso", price: 200 },
//     { name: "Cappuccino", price: 250 },
//     { name: "Croissant", price: 100 },
//   ];
// // const total = orders.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <div className="orders-page">
//       <h2>Your Orders </h2>

//       {orders.length === 0 ? (
//         <p>No orders yet.</p>
//       ) : (
//         <ul>
//           {orders.map((item, index) => (
//             <li key={index}>
//               {item.name} - ₹{item.price}
//             </li>
//           ))}
//         </ul>
//       )}

//       {/* <h3>Total: ₹{total}</h3> */}
//     </div>
//   );
// }

// export default Orders;
// import React, { useContext, useState } from "react";
// import { CartContext } from "./CartContext";
// import "./Orders.css";

// function Orders() {
//   const { cart, clearCart, total } = useContext(CartContext);
//   const [orders, setOrders] = useState([]);

//   const confirmOrder = () => {
//     if (cart.length === 0) return;
//     setOrders([...orders, ...cart]);
//     clearCart();
//   };

//   return (
//     <div className="orders-page">
//       <h2>Orders</h2>

//       <button onClick={confirmOrder}>Confirm Order</button>

//       {orders.length === 0 ? (
//         <p>No confirmed orders yet.</p>
//       ) : (
//         <ul>
//           {orders.map((item, index) => (
//             <li key={index}>
//               {item.name} - ₹{item.price}
//             </li>
//           ))}
//         </ul>
//       )}

//       {orders.length > 0 && <h3>Total: ₹{orders.reduce((sum, item) => sum + item.price, 0)}</h3>}
//     </div>
//   );
// }

// export default Orders;
// src/Orders.js
import React, { useContext } from "react";
import { CartContext } from "./CartContext"; // ✅ import CartContext
import "./Orders.css";

function Orders() {
  const { cart, removeFromCart, total, clearCart } = useContext(CartContext);

  return (
    <div className="orders-page">
      <h2>Your Orders</h2>

      {cart.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.price}{" "}
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </li>
            ))}
          </ul>
          <h3>Total: ₹{total}</h3>
          <button onClick={clearCart}>Clear Cart</button>
        </div>
      )}
    </div>
  );
}

export default Orders;
