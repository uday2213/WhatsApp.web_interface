import { formatTime, getStatusIcon } from '../data/mockData';

const MessageBubble = ({ message, isFromMe }) => {
  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className={`message-bubble ${isFromMe ? 'sent' : 'received'}`}>
      <div className="message-content">
        <p className="message-text">{message.text}</p>
        <div className="message-meta">
          <span className="message-time">
            {formatMessageTime(message.timestamp)}
          </span>
          {isFromMe && (
            <span className={`message-status ${message.status}`}>
              {getStatusIcon(message.status)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

