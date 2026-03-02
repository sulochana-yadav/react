
// // import { useState } from "react";

// // function Login() {
// //   const[isloggedin,setlsloggedin]=useState(false);
// //   return (
// //     <nav>
// //     {isloggedin?(
// //       <>
// //       <a>home</a>{" | "}
// //       <a>about</a>{" | "}
// //       <a>contact</a>{" | "}
// //       <button onClick={()=>{setlsloggedin(false)}}>logout</button>
// //       </>
// //       ):(
// //         <button onClick={()=>{setlsloggedin(true)}}>login</button>

// //         )}
// //         </nav>
// //       );
// //     }
// // export default Login;


// import { Link,useNavigate } from 'react-router-dom';
// import './Login.css';
// function Login() {
//   const navigate = useNavigate();
//   return (
//     <>
    
//     <form id="loginform">
//       <div className="page">
//       <label>Username:</label>
//       <input type="text" id="Username" placeholder="Enter Your username"></input>
//       <label>Password:</label>
//       <input type="password" id="Password" placeholder="Enter the password"></input> 
//     </div>
//     <div className="buttons"> 
//     {/* <Link to="/login"> */}
//     <button type="button"onClick={() =>
//     {   
//       alert("Login Successful!");
//       navigate("/home");
//     }}>Login</button><br/><br/>
//     {/* </Link> */}
//     <Link to="/register">
//     <button type="button">Register</button>
//     </Link>
//     </div>
//   </form>
//   </>
//   ); 
// }
// export default Login;





// // import { useState } from "react";
// // import { useNavigate, Link } from "react-router-dom";
// // import './Login.css';

// // function Login() {
// //   const [username, setUsername] = useState("");
// //   const [password, setPassword] = useState("");
// //   const navigate = useNavigate();

// //   const handleLogin = () => {
// //     if(username && password){
// //       navigate("/home");
// //     } else {
// //       alert("Please enter username and password");
// //     }
// //   };

//   // return (
//   //   <form id="loginform">
//   //     <h2>Login</h2>
//   //     <label>Username:</label>
//   //     <input 
//   //       type="text" 
//   //       placeholder="Enter Your username" 
//   //       value={username} 
//   //       onChange={(e) => setUsername(e.target.value)}
//   //     />
//   //     <label>Password:</label>
//   //     <input 
//   //       type="password" 
//   //       placeholder="Enter the password" 
//   //       value={password} 
//   //       onChange={(e) => setPassword(e.target.value)}
//   //     />
//   //     <div className="buttons">
//   //       <button type="button" onClick={handleLogin}>Login</button>
// //         <Link to="/register">
// //           <button type="button">Register</button>
// //         </Link>
// //       </div>
// //     </form>
// //   );
// // }

// // export default Login;


  import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username && password) {
      alert("Login Successful!");
      navigate("/home"); // go to Home page
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <div className="login-page">
      <form id="loginform">
        <h2>Login</h2>
        <label>Username:</label>
        <input
          type="text"
          placeholder="Enter Your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Enter Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="buttons">
          <button type="button" onClick={handleLogin}>
            Login
          </button>
          <Link to="/register">
            <button type="button">Register</button>
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;