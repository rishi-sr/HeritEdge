import React from 'react';
import Chaticon from './Chaticon';

const Chatmsg = ({ chat }) => {
  if (chat.hideInChat) return null;
  return (
    <div className={`message ${chat.role === "model" ? 'model' : 'user'}-message`}>
      {chat.role === "model" && <Chaticon />}
      <span className="message-text">{chat.text}</span>
    </div>
  );
};

export default Chatmsg;
