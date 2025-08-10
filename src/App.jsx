import { useState, useEffect } from 'react';
import { conversations } from './data/mockData';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import './App.css';

function App() {
  const [activeChat, setActiveChat] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleChatSelect = (conversation) => {
    setActiveChat(conversation);
  };

  const handleBackToChats = () => {
    setActiveChat(null);
  };

  return (
    <div className="whatsapp-container">
      {/* Mobile: Show either sidebar or chat */}
      {isMobile ? (
        <>
          {!activeChat ? (
            <Sidebar 
              conversations={conversations}
              onChatSelect={handleChatSelect}
              activeChat={activeChat}
            />
          ) : (
            <ChatArea 
              conversation={activeChat}
              onBack={handleBackToChats}
              isMobile={true}
            />
          )}
        </>
      ) : (
        /* Desktop: Show both sidebar and chat */
        <>
          <Sidebar 
            conversations={conversations}
            onChatSelect={handleChatSelect}
            activeChat={activeChat}
          />
          <ChatArea 
            conversation={activeChat}
            onBack={handleBackToChats}
            isMobile={false}
          />
        </>
      )}
    </div>
  );
}

export default App;

