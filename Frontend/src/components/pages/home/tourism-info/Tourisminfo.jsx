import React from 'react'
import './tourisminfo.scss'
import { motion } from 'framer-motion'
import Sliderapp from './slider/Sliderapp'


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


const Tourisminfo = () => {
  return (
    <div className="tourisminfo">
        <div className="infoText">
          <div className="tourism-design">
            <div className="tourism-video">
            <video autoPlay loop muted>
              <source src="/delhi/tourism/tourism3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            </div>
            <div className="tourism-text">
              <p>India’s tourism is a vibrant tapestry of history, culture, and natural beauty, offering travelers an unforgettable journey through its diverse landscapes. From the majestic Taj Mahal in Agra to the serene backwaters of Kerala, every destination tells a story of heritage and tradition. The bustling streets of Delhi, the royal palaces of Rajasthan, and the spiritual aura of Varanasi invite visitors to immerse themselves in the country’s rich past. Adventure seekers can explore the snow-capped Himalayas, while beach lovers can unwind on the golden shores of Goa. Whether it's heritage, spirituality, nature, or adventure, India’s tourism promises an experience like no other!</p>
            </div>
          </div>
          <motion.div className="slidingTextContainer" variants={sliderVariants} initial="initial" animate="animate">
          Tourism Places Tourism Places Tourism Places
        </motion.div>
          <p></p>
        </div>

        <Sliderapp/>
    </div>
  )
}

export default Tourisminfo
