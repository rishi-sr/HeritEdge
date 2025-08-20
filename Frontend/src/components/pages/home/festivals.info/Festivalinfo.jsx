import React from 'react'
import './festivalinfo.scss'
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


const Festivalinfo = () => {
  return (
    <div className="festivalinfo">
        <div className="infoText">
          <div className="festival-design">
            <div className="festival-video">
            <video autoPlay loop muted>
              <source src="/delhi/festival/festival3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            </div>
            <div className="festival-text">
              <p>India’s festivals are a vibrant celebration of its rich cultural heritage, offering travelers an immersive experience of tradition, color, and joy. From the dazzling lights of Diwali to the vibrant hues of Holi, each festival reflects the spirit of unity and devotion. Navratri brings nine nights of energetic dance, while Durga Puja showcases grand artistic idols and festivities. The lively beats of Bhangra during Baisakhi and the grandeur of Ganesh Chaturthi fill the streets with excitement. Whether it’s the spiritual essence of Makar Sankranti or the cultural performances of Pongal, India’s festivals provide an unforgettable experience for every traveler seeking to witness the country’s dynamic traditions.</p>
            </div>
          </div>
          <motion.div className="slidingTextContainer" variants={sliderVariants} initial="initial" animate="animate">
          Famous Festivals Famous Festivals Famous Festivals
        </motion.div>
          <p></p>
        </div>

        <Sliderapp/>
    </div>
  )
}

export default Festivalinfo
