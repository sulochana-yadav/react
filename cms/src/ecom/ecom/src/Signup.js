function Signup(){
    return(
        <div>
            <h2>Signup page</h2>
            <label>Name:</label>
            <input type="text" id="Name" placeholder="Enter your name"></input><br/><br/>
            <label>Email:</label>
            <input type="email" id="Email" placeholder="Enter your email"></input><br/><br/>
            <label>Password</label>
            <input type="password" id="password" placeholder="Enter your password"></input><br/><br/>
            <label>Confirm Password</label>
            <input type="confirmpassword" id="confirmpassword" placeholder="Enter your confirmpassword"></input><br/><br/>
            <button type="button" >Submit</button> 

        </div>
    );
}
export default Signup;