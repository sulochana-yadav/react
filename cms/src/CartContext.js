// // // src/CartContext.js
// // import React, { createContext, useState } from "react";

// // export const CartContext = createContext();

// // export function CartProvider({ children }) {
// //   const [cart, setCart] = useState([]);

// //   const addToCart = (item) => {
// //     setCart([...cart, item]);
// //   };

// //   const removeFromCart = (index) => {
// //     const newCart = [...cart];
// //     newCart.splice(index, 1);
// //     setCart(newCart);
// //   };

// //   const clearCart = () => setCart([]);

// //   const total = cart.reduce((sum, item) => sum + item.price, 0);

// //   return (
// //     <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
// //       {children}
// //     </CartContext.Provider>
// //   );
// // }
// // src/CartContext.js
// import React, { createContext, useState } from "react";

// export const CartContext = createContext();

// export function CartProvider({ children }) {
//   const [cart, setCart] = useState([]);

//   const addToCart = (item) => setCart([...cart, item]);
//   const removeFromCart = (index) => {
//     const newCart = [...cart];
//     newCart.splice(index, 1);
//     setCart(newCart);
//   };
//   const clearCart = () => setCart([]);
//   const total = cart.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <CartContext.Provider
//       value={{ cart, addToCart, removeFromCart, clearCart, total }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// } 
// src/CartContext.js
import React, { createContext, useState } from "react";

// Create the context
export const CartContext = createContext();

// Create the provider
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart([...cart, item]);
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };
  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}
