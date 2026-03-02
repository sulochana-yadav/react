import { Link } from 'react-router-dom';
import './Landing.css';
// import Register from './Register';
// import coffee from "./coffee.jpg";


function Landing() {
  return (
    <>
    <div className="body">
    <h1>E-commerce</h1>
    <Link to="/login">
      <button id="login">Login</button>{"/"}
    </Link>
    <Link to="/register">
    <button id="register">Register</button>
    </Link>  
  </div>
  {/* <div className="right">
      <img src={coffee} alt="coffee corner"  height={400} width={700}/>
    </div> */}
  </>
  ); 
}

export default Landing;