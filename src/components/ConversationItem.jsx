import { formatTime, getStatusIcon } from '../data/mockData';

const ConversationItem = ({ conversation, isActive, onClick }) => {
  const lastMessage = conversation.messages[conversation.messages.length - 1];
  const isLastMessageFromMe = lastMessage?.sender === 'me';

  return (
    <div 
      className={`conversation-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="conversation-avatar-container">
        <img 
          src={conversation.avatar} 
          alt={conversation.name}
          className="conversation-avatar"
        />
        {conversation.isOnline && (
          <div className="online-indicator"></div>
        )}
      </div>
      
      <div className="conversation-content">
        <div className="conversation-header">
          <h3 className="conversation-name">{conversation.name}</h3>
          <span className="conversation-time">
            {formatTime(conversation.lastMessageTime)}
          </span>
        </div>
        
        <div className="conversation-preview">
          <div className="last-message">
            {isLastMessageFromMe && (
              <span className={`message-status ${lastMessage.status}`}>
                {getStatusIcon(lastMessage.status)}
              </span>
            )}
            <span className="message-text">{conversation.lastMessage}</span>
          </div>
          
          {conversation.unreadCount > 0 && (
            <div className="unread-badge">
              {conversation.unreadCount}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationItem;

