// import { Link } from 'react-router-dom';
// import './Landing.css';
// // import Register from './Register';
// import coffee from "./coffee.jpg";


// function Landing() {
//   return (
//     <>
//     <div className="body">
//     <h1>Sulochana’s coffee corner</h1>
//     <Link to="/login">
//       <button id="login">Login</button>{"/"}
//     </Link>
//     <Link to="/register">
//     <button id="register">Register</button>
//     </Link>  
//   </div>
//   <div className="right">
//       <img src={coffee} alt="coffee corner"  height={400} width={700}/>
//     </div>
//   </>
//   ); 
// }

// export default Landing;
import { Link } from 'react-router-dom';
import './Landing.css';
import coffee from "./coffee.jpg";

function Landing() {
  return (
    <div className="landing-container">
      <div className="left">
        <h1>Sulochana’s Coffee Corner</h1>
        <div className="buttons">
          <Link to="/login">
            <button id="login">Login</button>
          </Link>
          <Link to="/register">
            <button id="register">Register</button>
          </Link>
        </div>
      </div>
      <div className="right">
        <img src={coffee} alt="coffee corner" className="coffee-img" />
      </div>
    </div>
  );
}

export default Landing;