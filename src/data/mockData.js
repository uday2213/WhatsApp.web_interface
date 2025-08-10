// Mock data for WhatsApp Web interface

export const conversations = [
  {
    wa_id: "1234567890",
    name: "John Doe",
    phone: "+1 234 567 890",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    lastMessage: "Hey, how are you doing?",
    lastMessageTime: "2024-01-10T14:30:00Z",
    unreadCount: 2,
    isOnline: true,
    messages: [
      {
        id: "msg1",
        text: "Hi there!",
        timestamp: "2024-01-10T14:25:00Z",
        sender: "1234567890",
        status: "read"
      },
      {
        id: "msg2",
        text: "Hello! How are you?",
        timestamp: "2024-01-10T14:26:00Z",
        sender: "me",
        status: "read"
      },
      {
        id: "msg3",
        text: "I'm doing great, thanks for asking!",
        timestamp: "2024-01-10T14:28:00Z",
        sender: "1234567890",
        status: "read"
      },
      {
        id: "msg4",
        text: "Hey, how are you doing?",
        timestamp: "2024-01-10T14:30:00Z",
        sender: "1234567890",
        status: "delivered"
      }
    ]
  },
  {
    wa_id: "0987654321",
    name: "Sarah Wilson",
    phone: "+1 098 765 4321",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    lastMessage: "See you tomorrow!",
    lastMessageTime: "2024-01-10T13:45:00Z",
    unreadCount: 0,
    isOnline: false,
    messages: [
      {
        id: "msg5",
        text: "Are we still meeting tomorrow?",
        timestamp: "2024-01-10T13:40:00Z",
        sender: "me",
        status: "read"
      },
      {
        id: "msg6",
        text: "Yes, absolutely! 2 PM at the coffee shop.",
        timestamp: "2024-01-10T13:42:00Z",
        sender: "0987654321",
        status: "read"
      },
      {
        id: "msg7",
        text: "Perfect! Looking forward to it.",
        timestamp: "2024-01-10T13:44:00Z",
        sender: "me",
        status: "read"
      },
      {
        id: "msg8",
        text: "See you tomorrow!",
        timestamp: "2024-01-10T13:45:00Z",
        sender: "0987654321",
        status: "read"
      }
    ]
  },
  {
    wa_id: "5555555555",
    name: "Mike Johnson",
    phone: "+1 555 555 5555",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    lastMessage: "Thanks for the help!",
    lastMessageTime: "2024-01-10T12:15:00Z",
    unreadCount: 0,
    isOnline: false,
    messages: [
      {
        id: "msg9",
        text: "Can you help me with the project?",
        timestamp: "2024-01-10T12:10:00Z",
        sender: "5555555555",
        status: "read"
      },
      {
        id: "msg10",
        text: "Sure! What do you need help with?",
        timestamp: "2024-01-10T12:12:00Z",
        sender: "me",
        status: "read"
      },
      {
        id: "msg11",
        text: "I'm having trouble with the React components.",
        timestamp: "2024-01-10T12:13:00Z",
        sender: "5555555555",
        status: "read"
      },
      {
        id: "msg12",
        text: "No problem! Let me send you some examples.",
        timestamp: "2024-01-10T12:14:00Z",
        sender: "me",
        status: "read"
      },
      {
        id: "msg13",
        text: "Thanks for the help!",
        timestamp: "2024-01-10T12:15:00Z",
        sender: "5555555555",
        status: "read"
      }
    ]
  },
  {
    wa_id: "7777777777",
    name: "Emma Davis",
    phone: "+1 777 777 7777",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    lastMessage: "That sounds great!",
    lastMessageTime: "2024-01-10T11:30:00Z",
    unreadCount: 1,
    isOnline: true,
    messages: [
      {
        id: "msg14",
        text: "Want to grab lunch today?",
        timestamp: "2024-01-10T11:25:00Z",
        sender: "me",
        status: "read"
      },
      {
        id: "msg15",
        text: "That sounds great!",
        timestamp: "2024-01-10T11:30:00Z",
        sender: "7777777777",
        status: "sent"
      }
    ]
  },
  {
    wa_id: "9999999999",
    name: "Alex Brown",
    phone: "+1 999 999 9999",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    lastMessage: "Good morning!",
    lastMessageTime: "2024-01-10T09:00:00Z",
    unreadCount: 0,
    isOnline: false,
    messages: [
      {
        id: "msg16",
        text: "Good morning!",
        timestamp: "2024-01-10T09:00:00Z",
        sender: "9999999999",
        status: "read"
      },
      {
        id: "msg17",
        text: "Morning! Have a great day!",
        timestamp: "2024-01-10T09:02:00Z",
        sender: "me",
        status: "read"
      }
    ]
  }
];

export const currentUser = {
  wa_id: "me",
  name: "You",
  phone: "+1 000 000 0000",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face"
};

// Helper function to format time
export const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = (now - date) / (1000 * 60 * 60);
  
  if (diffInHours < 24) {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  } else if (diffInHours < 168) { // Less than a week
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  }
};

// Helper function to get status icon
export const getStatusIcon = (status) => {
  switch (status) {
    case 'sent':
      return '✓';
    case 'delivered':
      return '✓✓';
    case 'read':
      return '✓✓';
    default:
      return '';
  }
};

