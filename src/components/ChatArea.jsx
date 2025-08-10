import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Smile } from 'lucide-react';
import MessageBubble from './MessageBubble';

const ChatArea = ({ conversation, onBack, isMobile }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  if (!conversation) {
    return (
      <div className="chat-area-empty">
        <div className="empty-state">
          <div className="whatsapp-logo">
            <svg width="300" height="300" viewBox="0 0 300 300" fill="none">
              <circle cx="150" cy="150" r="150" fill="#25D366" opacity="0.1"/>
              <circle cx="150" cy="150" r="120" fill="#25D366" opacity="0.2"/>
              <circle cx="150" cy="150" r="90" fill="#25D366" opacity="0.3"/>
              <path d="M150 60C99.25 60 58.33 100.92 58.33 151.67C58.33 170 63.75 187.08 73.33 201.67L60 240L99.17 226.92C113.33 235.83 130 240.83 147.5 240.83C198.25 240.83 239.17 199.92 239.17 149.17C239.17 98.42 198.25 60 150 60Z" fill="#25D366"/>
              <path d="M120 120L130 140L170 100" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2>WhatsApp Web</h2>
          <p>Send and receive messages without keeping your phone online.</p>
          <p>Use WhatsApp on up to 4 linked devices and 1 phone at the same time.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-area">
      {/* Chat Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          {isMobile && (
            <button className="back-btn" onClick={onBack}>
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="chat-avatar-container">
            <img 
              src={conversation.avatar} 
              alt={conversation.name}
              className="chat-avatar"
            />
            {conversation.isOnline && (
              <div className="online-indicator"></div>
            )}
          </div>
          <div className="chat-info">
            <h3 className="chat-name">{conversation.name}</h3>
            <p className="chat-status">
              {conversation.isOnline ? 'online' : `${conversation.phone}`}
            </p>
          </div>
        </div>
        
        <div className="chat-header-actions">
          <button className="action-btn">
            <Phone size={20} />
          </button>
          <button className="action-btn">
            <Video size={20} />
          </button>
          <button className="action-btn">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="messages-area">
        <div className="messages-container">
          {conversation.messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isFromMe={message.sender === 'me'}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="message-input-area">
        <form onSubmit={handleSendMessage} className="message-form">
          <button type="button" className="emoji-btn">
            <Smile size={20} />
          </button>
          
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Type a message"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="message-input"
            />
          </div>
          
          <button 
            type="submit" 
            className="send-btn"
            disabled={!newMessage.trim()}
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatArea;

