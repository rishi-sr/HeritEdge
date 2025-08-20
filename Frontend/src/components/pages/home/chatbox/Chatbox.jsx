import React, { useRef, useState, useEffect } from 'react';
import './chatbox.scss';
import Chatmsg from './chatmsg/Chatmsg';
import Chaticon from './chatmsg/Chaticon';

const Chatbox = ({ chatHistory, setchatHistory,  generateBotResponse}) => { 
  
  const inputRef = useRef();
  const chatBodyRef = useRef();
  const [showChatbot, setShowChatBot]=useState(false);
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;
    inputRef.current.value = '';

    setchatHistory(history => [...history, { role: "user", text: userMessage }]);

    setTimeout(()=> {
      setchatHistory((history) =>[...history, {role: "model", text:"Thinking...."}]);
      
      generateBotResponse([...chatHistory, {role: "user", text: `Using the details provided above, please address this query: ${userMessage}`}]);}, 600);

    
    
  };

  useEffect(() => {
      setTimeout(() => {
        if (chatBodyRef.current) {
          chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: "smooth" });
        }
      }, 100);
    }, [chatHistory]);

  return (
    <div className={`container ${showChatbot ? "show-chatbot": ""}`}>
      <button onClick={()=> setShowChatBot(prev => !prev)} id="chatbot-toggler">
        <span className="material-symbols-outlined">mode_comment</span>
        <span className="material-symbols-outlined">close</span>
      </button>
      <div className="chatbot-popup">
        <div className="chat-header">
          <div className="header-info">
            <Chaticon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button onClick={()=> setShowChatBot(prev => !prev)} className="material-symbols-outlined">keyboard_arrow_down</button>
        </div>

        <div ref={chatBodyRef} className="chat-body">
          <div className="message bot-message">
            <Chaticon />
            <p className="message-text">
              Hey There 🙋‍♂️ <br /> How can I help you today?
            </p>
          </div>

          {chatHistory.map((chat, index) => (
            <Chatmsg key={index} chat={chat} />
          ))}
        </div>

        <div className="chat-footer">
          <form className="chat-form" onSubmit={handleFormSubmit}>
            <input type="text" ref={inputRef} placeholder="Message.." className="message-input" required />
            <button type="submit" className="material-symbols-outlined">arrow_upward</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chatbox;
