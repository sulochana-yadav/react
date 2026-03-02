import './Signup.css';
function Signup() {
  return (
    <div className="page">
      <label>Email:</label>
      <input type="text" id="Email" placeholder="Enter Your Email"></input>
      <label>Password:</label>
      <input type="password" id="Password" placeholder="Enter the password"></input>
      <label>Conform password</label>
      <input type="confirmpassword" id="Confirmpassword" placeholder="Enter the confirmpassword"></input>
      <button onclick="Signup()">Signup</button>
      
    </div>
  ); 
}
export default Signup;
