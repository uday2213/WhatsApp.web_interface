import { useState } from 'react';
import { Search, MoreVertical } from 'lucide-react';
import ConversationItem from './ConversationItem';
import { currentUser } from '../data/mockData';

const Sidebar = ({ conversations, onChatSelect, activeChat }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = conversations.filter(conversation =>
    conversation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conversation.phone.includes(searchTerm)
  );

  return (
    <div className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="user-info">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.name}
            className="user-avatar"
          />
          <span className="user-name">WhatsApp</span>
        </div>
        <div className="header-actions">
          <button className="action-btn">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="conversations-list">
        {filteredConversations.map((conversation) => (
          <ConversationItem
            key={conversation.wa_id}
            conversation={conversation}
            isActive={activeChat?.wa_id === conversation.wa_id}
            onClick={() => onChatSelect(conversation)}
          />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;

