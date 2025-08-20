import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./festival.scss";

const Festival = () => {
    const ref = useRef();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["-50%", "100%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div className="Festival" ref={ref}>
      <motion.div className="festival1" style={{ y: yBg }}></motion.div>
      <motion.div className="text" style={{ y: yText }}>
        <h1>Famous Festivals</h1>
      </motion.div>
      <motion.div className="festival2" style={{ y: yBg }}></motion.div>
    </div>
  )
}

export default Festival
