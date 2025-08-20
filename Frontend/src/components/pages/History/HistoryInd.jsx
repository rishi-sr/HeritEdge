import React from 'react'
import './historyind.scss'
import Navbar from '../navbar/Navbar'
import BackToTop from '../backtotop/BackToTop'
import SliderHistory from './slider-history/SliderHistory';



const data = [
  { pos: "1", img: "/delhi/festival/diwali1.jpg", alt: "Golgappe" },
  { pos: "2", img: "/delhi/festival/diwali2.jpg", alt: "ht4" },
  { pos: "3", img: "/delhi/festival/diwali3.jpg", alt: "jm" },
  { pos: "4", img: "/delhi/festival/diwali4.jpg", alt: "lg1" },
  { pos: "5", img: "/delhi/festival/diwali5.jpg", alt: "Parantha" },
  { pos: "6", img: "/delhi/festival/holi1.jpg", alt: "Golgappe" },
  { pos: "7", img: "/delhi/festival/holi2.jpg", alt: "ht4" },
  { pos: "8", img: "/delhi/festival/holi3.jpg", alt: "jm" },
  { pos: "9", img: "/delhi/festival/holi4.jpg", alt: "lg1" },
  { pos: "10", img: "/delhi/festival/holi5.jpg", alt: "Parantha" },
];

const HistoryInd = () => {
  return (
    <>
    <Navbar/>
    <BackToTop/>
      <div className="banner">
        
        <div className="slider" style={{ "--quantity": 10 }}>
            {data.map((item)=>(
          <div className="item" style={{ "--position": item.pos}}><img src={item.img} alt={item.alt} /></div>
          ))};
        </div>
        

        <div className="content">
          <h1 data-content="Histories">Histories</h1>
          <div className="author">
            <h2>Explore the Histories</h2>
            <button className="floating-button" title="Click me!">
      Explore More
    </button>
          </div>
          <div className="model"></div>
        </div>
      </div>

      <div className="header">
        <div className="heading">
          <h1>Explore the Histories</h1>
          <div className="horizontal-line"></div>
        </div>

        <SliderHistory/>
      </div>
    </>
  )
}

export default HistoryInd
