import "./Products.css";
// import { useContext } from "react";
// import { CartContext } from "./CartContext";

function Products({ addToCart }) {
//   const { addToCart } = useContext(CartContext);

  const products = [
    { 
        name: "Mobile", 
        price: 15000, 
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" 
    },
    { 
        name: "Laptop", 
        price: 45000, 
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" 
    },
    { 
        name: "Headphones", 
        price: 2000, 
        image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167" 
    },
    { 
        name: "Smartwatch", 
        price: 5000, 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" 
    },
    { 
        name: "Camera", 
        price: 25000, 
        image: "https://images.unsplash.com/photo-1519183071298-a2962d9d39bb" 
    },
    { 
        name: "Shoes", 
        price: 2500, 
        image: "https://images.unsplash.com/photo-1528701800484-2c20c1a2aa5d" 
    },
    { 
        name: "Backpack", 
        price: 1500, 
        image: "https://images.unsplash.com/photo-1542831371-d531d36971e6" 
    },
    { 
        name: "Sunglasses", 
        price: 1200, 
        image: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde" 
    },
    { 
        name: "Watch", 
        price: 7000, 
        image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b" 
    },
    { 
        name: "T-shirt", 
        price: 800, 
        image: "https://images.unsplash.com/photo-1521335629791-ce4aec67ddbc" 
    },
    { 
        name: "Jeans", 
        price: 1800, 
        image: "https://images.unsplash.com/photo-1581235720704-5ed1a7c0128c" 
    },
    { 
        name: "Gaming Console", 
        price: 30000, 
        image: "https://images.unsplash.com/photo-1606813902836-f31f4aee0cf6" 
    },
    { 
        name: "Tablet", 
        price: 18000, 
        image: "https://images.unsplash.com/photo-1510557880182-3c5c38ff1b98" 
    },
    { 
        name: "Printer", 
        price: 7000, 
        image: "https://images.unsplash.com/photo-1581092795361-7cb2b9b2c187" 
    },
    { 
        name: "Keyboard", 
        price: 1500, 
        image: "https://images.unsplash.com/photo-1555617117-08ee3e4a2293" 
    }
  ];

  return (
    <div className="products">
      <h1>Products</h1>
      <div className="product-list">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
