export default function ConversationItem({
  conversation,
  isSelected,
  onSelect,
  currentUserId,
  onlineUsers,
}) {
  const otherParticipant = conversation.participants.find(
    (p) => p._id !== currentUserId
  );

  if (!otherParticipant) return null;

  const isOnline = onlineUsers.includes(otherParticipant._id);
  const lastMsg = conversation.lastMessage;
  const timeStr = lastMsg?.timestamp
    ? new Date(lastMsg.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-3 p-4 transition-colors cursor-pointer border-none text-left ${
        isSelected
          ? "bg-neon-blue/10 border-l-2 border-l-neon-blue"
          : "hover:bg-cyber-card/50"
      }`}
    >
      <div className="relative shrink-0">
        <img
          src={otherParticipant.profilePic}
          alt=""
          className="w-11 h-11 rounded-full bg-cyber-border"
        />
        {isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-neon-green rounded-full border-2 border-chat-sidebar" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-white text-sm font-medium truncate">
            {otherParticipant.fullName}
          </p>
          {timeStr && (
            <span className="text-gray-600 text-xs shrink-0 ml-2">{timeStr}</span>
          )}
        </div>
        <p className="text-gray-500 text-xs truncate mt-0.5">
          {lastMsg?.text || "Start a conversation"}
        </p>
      </div>
    </button>
  );
}
