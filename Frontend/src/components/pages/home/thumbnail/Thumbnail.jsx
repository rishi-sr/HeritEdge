import React, { useState, useEffect, useRef } from 'react';
import './thumbnail.scss';
import { motion } from "framer-motion";
import Chatbox from '../chatbox/Chatbox';
import { projectInfo } from '../../../projectInfo';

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


const Thumbnail = () => {
  const [thumbImg, setThumbImg] = useState("/png/thumb1.png"); 
  const chatBodyRef = useRef();
  const [chatHistory, setchatHistory] = useState([
    { hideInChat: true, role: "model", text: projectInfo },
  ]);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth <= 768;
      setThumbImg(isMobile ? "/png/thumb2.png" : "/png/thumb1.png");
    };

    handleResize(); 
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize); 
  }, []);

  const generateBotResponse = async (history) => {
    const updateHistory = (text) => {
      setchatHistory((prev) => {
        const updated = [...prev];
        const index = updated.findIndex(msg => msg.text === "Thinking....");
        if (index !== -1) updated[index] = { role: "model", text };
        else updated.push({ role: "model", text });
        return updated;
      });
    };

    const formattedHistory = history.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    try {
      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: formattedHistory }),
      });

      if (!response.ok) throw new Error("Something went wrong!");

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/\*\*(.*?)\*\*/g, "$1").trim();
      updateHistory(text || "Response error.");
    } catch (err) {
      console.error(err);
      updateHistory("I'm sorry, but I couldn't process your request.");
    }
  };

  return (
    <div id="thumb">
      <Chatbox
        chatHistory={chatHistory}
        setchatHistory={setchatHistory}
        generateBotResponse={generateBotResponse}
        chatBodyRef={chatBodyRef}
      />
      <div className="banner">
        
        <div className="slider" style={{ "--quantity": 10 }}>
            {data.map((item)=>(
          <div className="item" style={{ "--position": item.pos}}><img src={item.img} alt={item.alt} /></div>
          ))};
        </div>
        

        <div className="content">
          <h1 data-content="HeritEdge">HeritEdge</h1>
          <div className="author">
            <h2>Explore the Heritedge</h2>
            <button className="floating-button" title="Click me!">
      Explore More
    </button>
          </div>
          <div className="model"></div>
        </div>
      </div>
    </div>
  );
};

export default Thumbnail;
