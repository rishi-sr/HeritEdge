import React, { useEffect, useState } from "react";
import "./foodinfo.scss";
import { motion } from "framer-motion";
import Sliderapp from "./slider/Sliderapp";

const sliderVariants = {
  initial: {
    x: 0,
  },
  animate: {
    x: "-220%",
    transition: {
      duration: 20,
      repeat: Infinity,
      repeatType: "mirror",
    },
  },
};

const Foodinfo = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
    };

    handleResize(); // check on mount
    window.addEventListener("resize", handleResize); // check on resize

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const largeScreenText = `India's cuisine is a vibrant blend of rich spices, diverse
  ingredients, and age-old traditions. From the buttery flavors of
  Punjab’s Butter Chicken to the fiery Hyderabadi Biryani, every
  region offers a unique taste of its culture. The streets of India
  are filled with delicious snacks like Pani Puri, Samosa, and Vada
  Pav, while traditional sweets like Rasgulla and Jalebi add the
  perfect touch of indulgence. Whether it’s North India’s creamy
  curries or South India’s aromatic dosas, Indian food is a feast
  for the senses!`;

  const mobileText = `India’s cuisine is a flavorful blend of spices, regional ingredients, and tradition. From Butter Chicken and Hyderabadi Biryani to street foods like Pani Puri and Samosa, every bite reflects culture. With creamy curries, aromatic dosas, and sweets like Jalebi, Indian food is a true sensory delight.`;

  return (
    <div className="foodinfo">
      <div className="infoText">
        <div className="food-design">
          <div className="food-video">
            <video autoPlay loop muted>
              <source src="/delhi/food/food3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="food-text">
            <p>{isMobile ? mobileText : largeScreenText}</p>
          </div>
        </div>

        <motion.div
          className="slidingTextContainer"
          variants={sliderVariants}
          initial="initial"
          animate="animate"
        >
          Famous Food Famous Food Famous Food
        </motion.div>
      </div>

      <Sliderapp />
    </div>
  );
};

export default Foodinfo;
