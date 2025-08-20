import React, {useEffect} from "react";
import './about.scss'
import Navbar from '../navbar/Navbar'
import Footer from '../home/wrapper/footer/Footer'
import BackToTop from "../backtotop/BackToTop";

const About = () => {
  




  return (
    <>
    <Navbar/>
    <BackToTop/>
    <div className="About">

      <div className="card">
        <div className="icon">
          <img src="/png/mission.png" alt="" />
        </div>
        <div className="Header">
          <h2>MISSION</h2>
        </div>
        <div className="text">
          Heritedge aims to preserve and promote the cultural essence of India by integrating modern technologies like Augmented Reality, Virtual Reality, and geolocation tools. We strive to provide an engaging, educational, and interactive platform that brings India's food, festivals, dances, and traditional attire to life for learners, travelers, and culture enthusiasts worldwide.
        </div>
      </div>
      <div className="card">
      <div className="icon">
          <img src="/png/vision.png" alt="" />
        </div>
        <div className="Header">
          <h2>VISION</h2>
        </div>
        <div className="text">
        To become the leading digital gateway to India's diverse cultural heritage, empowering global audiences to explore and celebrate the richness of Indian traditions through immersive technology.
        </div>
	    </div>
      <div className="card">
      <div className="icon">
          <img src="/png/values.png" alt="" />
        </div>
        <div className="Header">
          <h2>VALUES</h2>
        </div>
        <div className="text">
          At HeritEdge, our core values are rooted in cultural respect, innovation, and education. We believe in honoring the diversity and depth of Indian heritage while using cutting-edge technologies to make it accessible and engaging. Integrity, inclusivity, and curiosity guide our mission to connect people—both locally and globally—to the living traditions of India in a way that is immersive, informative, and inspiring.
        </div>
      </div>
    </div>

    {/* About Team */}
    <div className="team">
     {/*Wheel*/}
     <div className="body">
        <div className="wheelleft">
          <img src="/png/wheel.png" alt="Left Wheel" />
        </div>
        <div className="wheelright">
          <img src="/png/wheel.png" alt="Right Wheel" />
        </div>
    </div>

      <div className="cardteam team1">
        <div className="image">
          <img src="/team/rishi.jpg" alt="" />
        </div>
        <div className="overlay">
        <div className="Name">Rishi Srivastava</div>
        <div className="role">Team Leader</div>  
        </div>
      </div>
      <div className="cardteam team2">
        <div className="image">
          <img src="/team/vishali.jpg" alt="" />
        </div>
        <div className="overlay">
        <div className="Name">Vishali Sharma</div>
        <div className="role">Data Entry</div>  
        </div>  
      </div>
      <div className="cardteam team3">
        <div className="image">
          <img src="/team/kashish.jpg" alt="" />
        </div>
        <div className="overlay">
        <div className="Name">Kashish Singh</div>
        <div className="role">Content Writer</div>  
        </div>  
      </div>
      <div className="cardteam team4">
        <div className="image">
          <img src="/team/rajnish.jpg" alt="" />
        </div>
        <div className="overlay">
        <div className="Name">Rajnish Kr. Jha</div>
        <div className="role">Backend</div>  
        </div> 
      </div>
    </div>
    <Footer/>

    
    </>
  );
};

export default About;
