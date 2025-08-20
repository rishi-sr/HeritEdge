import "./navbar.scss"
import { motion } from "framer-motion"
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="navbar">
      <div className="wrapper">
        <div className="part1">
          <motion.img src="/png/HeritEdge.png" alt="logo" id="logo" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} />
          <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>HeritEdge</motion.span>
        </div>

        <div className="openbar" onClick={() => setOpen(!open)}>
          <FaBars />
        </div>

        <div className={`part2 ${open ? "open" : ""}`}>
          <motion.div className="bar" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <Link className="hover" to="/">Home</Link> 
            <Link className="hover" to="/about">About</Link> 
            <Link className="hover" to="/map">Map</Link>
            <Link className="hover" to="/contact-us">Contact Us</Link>
            {user ? (
  <>
    <p>
      {user.fullName}
    </p>
    
      <button
        onClick={() => {
          localStorage.removeItem("user");
          window.location.reload();
        }}
      >
        Logout
      </button>
  </>
) : (
    <Link className="hover" to="/login">Login/Sign Up</Link>
  
)}
            
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
