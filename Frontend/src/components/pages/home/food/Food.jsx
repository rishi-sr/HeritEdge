import React, { useRef } from 'react'
import {motion, useScroll, useTransform} from "framer-motion";
import "./food.scss"

const Food = () => {

  const ref = useRef();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });


  const yText = useTransform(scrollYProgress, [0, 1], ["-50%", "100%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="Food" ref={ref}>
      <motion.div className="food1" style={{ y: yBg }}></motion.div>
      <motion.div className="text" style={{ y: yText }}>
        <h1>Famous Foods</h1>
      </motion.div>
      <motion.div className="food2" style={{ y: yBg }}></motion.div>
    </div>
  );
}

export default Food
