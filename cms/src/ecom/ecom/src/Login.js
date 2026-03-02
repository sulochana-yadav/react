import { useState } from "react";

function Login() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav>
      {isLoggedIn ? (
        <>
          <button>Home</button>{" | "}
          <button>About</button>{" | "}
          <button>Contact</button>{" | "}
          <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        </>
      ) : (
        <button onClick={() => setIsLoggedIn(true)}>Login</button>
      )}
    </nav>
  );
}

export default Login;
