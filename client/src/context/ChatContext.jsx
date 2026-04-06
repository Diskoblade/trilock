import { createContext, useState, useCallback } from "react";
import { messageApi, userApi } from "../utils/api";

export const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const fetchConversations = useCallback(async () => {
    const data = await messageApi.getConversations();
    setConversations(data);
  }, []);

  const fetchUsers = useCallback(async () => {
    const data = await userApi.getUsers();
    setUsers(data);
  }, []);

  const selectConversation = useCallback(async (conversation) => {
    setSelectedConversation(conversation);
    setLoadingMessages(true);
    try {
      const msgs = await messageApi.getMessages(conversation._id);
      setMessages(msgs);
    } catch {
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  const startConversation = useCallback(async (receiverId) => {
    const conversation = await messageApi.getOrCreateConversation(receiverId);
    setSelectedConversation(conversation);
    try {
      const msgs = await messageApi.getMessages(conversation._id);
      setMessages(msgs);
    } catch {
      setMessages([]);
    }
    await fetchConversations();
    return conversation;
  }, [fetchConversations]);

  const sendMessage = useCallback(async (messageData) => {
    const newMessage = await messageApi.sendMessage(messageData);
    setMessages((prev) => [...prev, newMessage]);
    // Update conversation's last message in sidebar
    setConversations((prev) =>
      prev.map((c) =>
        c._id === messageData.conversationId
          ? {
              ...c,
              lastMessage: {
                text: newMessage.messageType === "plain"
                  ? newMessage.content.substring(0, 50)
                  : `[${newMessage.messageType} message]`,
                sender: newMessage.sender._id,
                timestamp: newMessage.createdAt,
              },
              updatedAt: newMessage.createdAt,
            }
          : c
      )
    );
    return newMessage;
  }, []);

  const addIncomingMessage = useCallback((message, conversationId) => {
    setMessages((prev) => {
      if (prev.length > 0 && prev[0].conversationId === conversationId) {
        return [...prev, message];
      }
      return prev;
    });
    setConversations((prev) =>
      prev.map((c) =>
        c._id === conversationId
          ? {
              ...c,
              lastMessage: {
                text: message.messageType === "plain"
                  ? message.content.substring(0, 50)
                  : `[${message.messageType} message]`,
                sender: message.sender._id || message.sender,
                timestamp: message.createdAt,
              },
              updatedAt: message.createdAt,
            }
          : c
      )
    );
  }, []);

  return (
    <ChatContext.Provider
      value={{
        conversations,
        selectedConversation,
        messages,
        users,
        loadingMessages,
        fetchConversations,
        fetchUsers,
        selectConversation,
        startConversation,
        sendMessage,
        addIncomingMessage,
        setSelectedConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}
