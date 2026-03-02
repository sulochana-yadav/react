// import { BrowserRouter,Routes,Route}  from "react-router-dom" ;
// import Landing from "./Landing";
// import Login from "./Login";
// import Register from "./Register";
// import Navbar from "./Navbar";
// import Home from "./Home";
// import Menu from "./Menu";
// import Orders  from "./Orders";
// import Offers from "./Offers";   
// import Reviews from "./Reviews";
// import About from "./About";
// import Contact from "./Contact";
// import Directors from "./Directors";
// import Footer from "./Footer";

// // import Register from "./Register";
// function Link(){
//     return(
//         <>
//         <BrowserRouter>
//               <Routes>
//                <Route path="/" element={<Landing/>}/>
//                <Route path="/login" element={<Login/>}/>
//                <Route path="/register" element={<Register/>}/>
//                <Route path="/home" element={<><Navbar /><Home /></>}/>
//                <Route path="/menu" element={<><Navbar /><Menu /></>} />
//                <Route path="/orders" element={<><Navbar /><Orders /></>}/>
//                <Route path="/offers" element={<><Navbar /><Offers /></>}/>
//                <Route path="/reviews" element={<><Navbar /><Reviews /></>}/>
//                <Route path="/about" element={<><Navbar /><About /></>}/>
//                <Route path="/contact" element={<><Navbar /><Contact /></>}/>
//                <Route path="/Directors" element={<><Navbar /><Directors /></>}/>
//                {/* <Route path="/footer" element={<><Navbar /><Footer /></>}/> */}
//                {/* <Route path="/Register" element={<Register/>}/> */}
               
//               </Routes>
//               <Footer/>
//         </BrowserRouter>
//         </>
//     );
// }
// export default Link;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./Landing";
import Login from "./Login";
import Register from "./Register";
import Navbar from "./Navbar";
import Home from "./Home";
import Menu from "./Menu";
import Orders from "./Orders";
import Offers from "./Offers";   
import Reviews from "./Reviews";
import About from "./About";
import Contact from "./Contact";
import Directors from "./Directors";
import Footer from "./Footer";

function LinkRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages without Navbar */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Pages with Navbar */}
        <Route path="/home" element={<><Navbar /><Home /></>} />
        <Route path="/menu" element={<><Navbar /><Menu /></>} />
        <Route path="/orders" element={<><Navbar /><Orders /></>} />
        <Route path="/offers" element={<><Navbar /><Offers /></>} />
        <Route path="/reviews" element={<><Navbar /><Reviews /></>} />
        <Route path="/about" element={<><Navbar /><About /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /></>} />
        <Route path="/directors" element={<><Navbar /><Directors /></>} />
      </Routes>
      {/* Footer always visible */}
      <Footer />
    </BrowserRouter>
  );
}

export default LinkRoutes;