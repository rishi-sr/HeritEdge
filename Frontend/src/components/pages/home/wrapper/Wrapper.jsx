import React from "react";
import Footer from "./footer/Footer";
import "./wrapper.scss";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from 'framer-motion'
import { Link } from "react-router-dom";

const data = [
    { name: "History", vid: "/delhi/history.mp4", about: "History reflects the rich heritage, ancient civilizations, and cultural evolution through time.", link: "/history"},
    { name: "Dress", vid: "/delhi/dress.mp4", about: "Traditional dress showcases unique fabrics, intricate designs, and vibrant colors that represent cultural identity.",link:"/dress" },
    { name: "Dance", vid: "/delhi/dance.mp4", about: "Dance is an expressive art form that combines rhythm, movement, and storytelling to convey emotions and traditions.",link:"/dance" }
];


const sliderVariants={
    initial:{
      x:0,
    },
    animate:{
      x:"-220%",
      transition:{
        duration: 20,
        repeat:Infinity,
        repeatType:"mirror",
      },
    },
  };

const Wrapper = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1
    };

    return (
        <div className="Wrapper">
            <motion.div className="slidingTextContainer" variants={sliderVariants} initial="initial" animate="animate">
          HeritEdge HeritEdge HeritEdge HeritEdge HeritEdge
        </motion.div>
            <div className="card">
                <Slider {...settings}>
                    {data.map((d, index) => (
                        <div className="Info" key={index}>
                            <div className="Info1">
                                <video autoPlay loop muted>
                                    <source src={d.vid} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                            <div className="details">
                                <p className="detail-text">{d.name}</p>
                                <p>{d.about}</p>
                                <button className="button"><Link to={d.link}>Read More</Link></button>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
            <Footer />
        </div>
    );
};

export default Wrapper;
