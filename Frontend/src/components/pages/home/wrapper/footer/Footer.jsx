import React from 'react';
import './footer.scss';
import { TiSocialInstagram } from "react-icons/ti";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="Footer">
      <div className="upper">
        <div className="aboutus">
          <h1>About Us</h1>
          <p>We are a group of 4 students creating a project to boost tourism in India, showcasing many unknown cultures of India.</p>
          <img className="logofoot" src="/png/logo1.png" alt=""/>
        </div>

        <div className="quicklink">
          <h1>Quick Links</h1>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
          </ul>
        </div>

        <div className="Followus">
          <h1>Follow Us</h1>
          <div className="social-icons">
            <a href="https://www.instagram.com/team._dynamix" aria-label="Instagram" ><TiSocialInstagram /></a>
          </div>
        </div>
      </div>

      <div className="lower">
        <p>© 2025 The Heritage Project. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
