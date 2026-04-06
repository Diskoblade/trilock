import Sidebar from "../components/chat/Sidebar";
import ChatContainer from "../components/chat/ChatContainer";
import { ChatProvider } from "../context/ChatContext";

export default function ChatPage() {
  return (
    <ChatProvider>
      <div className="flex h-screen pt-14">
        <Sidebar />
        <ChatContainer />
      </div>
    </ChatProvider>
  );
}
