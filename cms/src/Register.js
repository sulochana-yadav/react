// import "./Register.css";

// function Register() {
//   return (
//     <form id="registerform">
//       <h2>Register</h2>

//       <label>Username</label>
//       <input type="text" id="username" placeholder="Enter username" />

//       <label>Password</label>
//       <input type="password" id="password" placeholder="Enter password" />

//       <div className="buttons">
//         <button
//           type="button"
//           onClick={() => {
//             const username = document.getElementById("username").value;
//             const password = document.getElementById("password").value;

//             if (username === "" || password === "") {
//               alert("Please fill all fields");
//             } else {
//               alert("Registered successfully!");
//               window.location.href = "/login";
//             }
//           }}
//         >
//           Register
//         </button>
//       </div>
//     </form>
//   );
// }

// export default Register;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (username === "" || password === "") {
      alert("Please fill all fields");
    } else {
      alert("Registered successfully!");
      navigate("/login");
    }
  };

  return (
    <form id="registerform">
      <h2>Register</h2>

      <label>Username</label>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="buttons">
        <button type="button" onClick={handleRegister}>
          Register
        </button>
      </div>
    </form>
  );
}

export default Register;