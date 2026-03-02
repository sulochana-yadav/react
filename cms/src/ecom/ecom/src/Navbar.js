import { Link } from 'react-router-dom';
// import logo from './coffee.jpg';
import './Navbar.css';

function Navbar() {
  return (
    <div className="navbar">
      {/* <img src={logo} alt="Coffee Corner" className="logo" /> */}
      <h2>E-commerce</h2>
      <nav>
        <ul>
          <Link to="/home">Home</Link>
          <Link to="/Products">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/cart">Cart</Link> 
          {/* <Link to="/reviews">Reviews</Link> */}
          <Link to="/about">About</Link>
          {/* <Link to="/contact">Contact</Link> */}
          {/* <Link to="/directors">Directors</Link> */}
          {/* <Link to="/footer">Footer</Link> */}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;