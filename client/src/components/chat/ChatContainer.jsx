import { useContext, useEffect, useRef } from "react";
import { Shield, Lock, MessageSquare } from "lucide-react";
import { ChatContext } from "../../context/ChatContext";
import { AuthContext } from "../../context/AuthContext";
import { SocketContext } from "../../context/SocketContext";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

export default function ChatContainer() {
  const { authUser } = useContext(AuthContext);
  const {
    selectedConversation,
    messages,
    loadingMessages,
    sendMessage,
    addIncomingMessage,
  } = useContext(ChatContext);
  const { socket, onlineUsers } = useContext(SocketContext);
  const messagesEndRef = useRef(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Listen for incoming messages
  useEffect(() => {
    if (!socket) return;

    function handleReceiveMessage({ message, conversationId }) {
      addIncomingMessage(message, conversationId);
    }

    socket.on("receive_message", handleReceiveMessage);
    return () => socket.off("receive_message", handleReceiveMessage);
  }, [socket, addIncomingMessage]);

  // Join conversation room
  useEffect(() => {
    if (!socket || !selectedConversation) return;
    socket.emit("join_chat", { conversationId: selectedConversation._id });
  }, [socket, selectedConversation]);

  if (!selectedConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-chat-bg">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-16 h-16 text-gray-700" />
          </div>
          <h3 className="text-xl text-gray-500 font-medium mb-2">
            Welcome to TriLock Chat
          </h3>
          <p className="text-gray-600 text-sm max-w-sm">
            Select a conversation or start a new one to begin secure messaging
            with encryption, obfuscation, and steganography.
          </p>
        </div>
      </div>
    );
  }

  const otherParticipant = selectedConversation.participants.find(
    (p) => p._id !== authUser._id
  );
  const isOnline = onlineUsers.includes(otherParticipant?._id);

  return (
    <div className="flex-1 flex flex-col bg-chat-bg">
      {/* Chat header */}
      <div className="px-6 py-4 bg-chat-sidebar/50 border-b border-cyber-border flex items-center gap-3">
        <div className="relative">
          <img
            src={otherParticipant?.profilePic}
            alt=""
            className="w-10 h-10 rounded-full bg-cyber-border"
          />
          {isOnline && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-neon-green rounded-full border-2 border-chat-sidebar" />
          )}
        </div>
        <div>
          <h3 className="text-white font-medium text-sm">
            {otherParticipant?.fullName}
          </h3>
          <p className="text-xs text-gray-500">
            {isOnline ? (
              <span className="text-neon-green">Online</span>
            ) : (
              "Offline"
            )}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1 text-gray-600 text-xs">
          <Lock className="w-3.5 h-3.5" />
          <span>End-to-end secured</span>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {loadingMessages ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500">Loading messages...</div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 text-gray-700 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">
                No messages yet. Say hello!
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg._id}
              message={msg}
              isOwn={
                (msg.sender._id || msg.sender) === authUser._id
              }
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message input */}
      <MessageInput
        onSendMessage={sendMessage}
        conversationId={selectedConversation._id}
      />
    </div>
  );
}
