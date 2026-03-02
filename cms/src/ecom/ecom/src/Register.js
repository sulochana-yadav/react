import "./Register.css";

function Register() {
  return (
    <form id="registerform">
      <h2>Register</h2>

      <label>Username</label>
      <input type="text" id="username" placeholder="Enter username" />

      <label>Password</label>
      <input type="password" id="password" placeholder="Enter password" />

      <div className="buttons">
        <button
          type="button"
          onClick={() => {
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            if (username === "" || password === "") {
              alert("Please fill all fields");
            } else {
              alert("Registered successfully!");
              window.location.href = "/login";
            }
          }}
        >
          Register
        </button>
      </div>
    </form>
  );
}

export default Register;s