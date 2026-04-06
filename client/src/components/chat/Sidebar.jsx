import { useContext, useEffect, useState } from "react";
import { Search, Plus, MessageSquare } from "lucide-react";
import { ChatContext } from "../../context/ChatContext";
import { AuthContext } from "../../context/AuthContext";
import { SocketContext } from "../../context/SocketContext";
import ConversationItem from "./ConversationItem";

export default function Sidebar() {
  const { authUser } = useContext(AuthContext);
  const {
    conversations,
    users,
    fetchConversations,
    fetchUsers,
    selectConversation,
    startConversation,
    selectedConversation,
  } = useContext(ChatContext);
  const { onlineUsers } = useContext(SocketContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUsers, setShowUsers] = useState(false);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  function handleNewChat() {
    setShowUsers(true);
    fetchUsers();
  }

  async function handleSelectUser(userId) {
    await startConversation(userId);
    setShowUsers(false);
    setSearchQuery("");
  }

  const filteredConversations = conversations.filter((conv) => {
    if (!searchQuery) return true;
    const otherParticipant = conv.participants.find(
      (p) => p._id !== authUser._id
    );
    return otherParticipant?.fullName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  const filteredUsers = users.filter((u) =>
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-80 bg-chat-sidebar border-r border-cyber-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-cyber-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-neon-blue" />
            Messages
          </h2>
          <button
            onClick={handleNewChat}
            className="p-2 rounded-lg bg-cyber-card hover:bg-neon-blue/10 text-gray-400 hover:text-neon-blue transition-colors cursor-pointer border-none"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={showUsers ? "Search users..." : "Search conversations..."}
            className="w-full pl-10 pr-4 py-2.5 bg-cyber-card border border-cyber-border rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/30 transition-colors"
          />
        </div>

        {showUsers && (
          <button
            onClick={() => setShowUsers(false)}
            className="mt-2 text-xs text-neon-blue hover:text-neon-purple transition-colors bg-transparent border-none cursor-pointer"
          >
            Back to conversations
          </button>
        )}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {showUsers ? (
          // User list for new conversations
          filteredUsers.length === 0 ? (
            <p className="text-gray-500 text-sm text-center mt-8">
              No users found
            </p>
          ) : (
            filteredUsers.map((user) => (
              <button
                key={user._id}
                onClick={() => handleSelectUser(user._id)}
                className="w-full flex items-center gap-3 p-4 hover:bg-cyber-card/50 transition-colors cursor-pointer bg-transparent border-none text-left"
              >
                <div className="relative">
                  <img
                    src={user.profilePic}
                    alt=""
                    className="w-10 h-10 rounded-full bg-cyber-border"
                  />
                  {onlineUsers.includes(user._id) && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-neon-green rounded-full border-2 border-chat-sidebar" />
                  )}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">
                    {user.fullName}
                  </p>
                  <p className="text-gray-500 text-xs">@{user.username}</p>
                </div>
              </button>
            ))
          )
        ) : (
          // Conversation list
          filteredConversations.length === 0 ? (
            <div className="text-center mt-12 px-4">
              <MessageSquare className="w-12 h-12 text-gray-700 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No conversations yet</p>
              <p className="text-gray-600 text-xs mt-1">
                Click + to start a new chat
              </p>
            </div>
          ) : (
            filteredConversations.map((conv) => (
              <ConversationItem
                key={conv._id}
                conversation={conv}
                isSelected={selectedConversation?._id === conv._id}
                onSelect={() => selectConversation(conv)}
                currentUserId={authUser._id}
                onlineUsers={onlineUsers}
              />
            ))
          )
        )}
      </div>
    </div>
  );
}
