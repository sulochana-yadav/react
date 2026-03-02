// import { Link } from 'react-router-dom';
// import logo from './coffee.jpg';
// import './Navbar.css';

// function Navbar() {
//   return (
//     <div className="navbar">
//       <img src={logo} alt="Coffee Corner" className="logo" />
//       <h2>Sulochana’s Coffee Corner</h2>
//       <nav>
//         <ul>
//           <Link to="/home">Home</Link>
//           <Link to="/menu">Menu</Link>
//           <Link to="/orders">Orders</Link>
//           <Link to="/offers">Offers</Link> 
//           <Link to="/reviews">Reviews</Link>
//           <Link to="/about">About</Link>
//           <Link to="/contact">Contact</Link>
//           <Link to="/directors">Directors</Link>
//           {/* <Link to="/footer">Footer</Link> */}
//         </ul>
//       </nav>
//     </div>
//   );
// }

// export default Navbar;
import { Link } from 'react-router-dom';
import logo from './coffee.jpg';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Coffee Corner" className="logo" />
        <h2>Sulochana’s Coffee Corner</h2>
      </div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/orders">Orders</Link></li>
          <li><Link to="/offers">Offers</Link></li>
          <li><Link to="/reviews">Reviews</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/directors">Directors</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;