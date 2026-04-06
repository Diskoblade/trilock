import { Server } from "socket.io";

const userSocketMap = {}; // { userId: socketId }

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

export function getOnlineUsers() {
  return Object.keys(userSocketMap);
}

export function initializeSocket(server) {
  const isProduction = process.env.NODE_ENV === "production";
  const io = new Server(server, {
    cors: {
      origin: isProduction ? true : (process.env.CLIENT_URL || "http://localhost:5173"),
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;

    if (userId && userId !== "undefined") {
      userSocketMap[userId] = socket.id;
      // Broadcast online users to all connected clients
      io.emit("online_users", getOnlineUsers());
      console.log(`User connected: ${userId} (socket: ${socket.id})`);
    }

    // Join a specific conversation room
    socket.on("join_chat", ({ conversationId }) => {
      socket.join(conversationId);
    });

    // Handle real-time message sending
    socket.on("send_message", (data) => {
      const { receiverId, message, conversationId } = data;
      const receiverSocketId = getReceiverSocketId(receiverId);

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive_message", {
          message,
          conversationId,
        });
      }
    });

    // Typing indicators
    socket.on("typing", ({ conversationId, userId }) => {
      socket.to(conversationId).emit("typing", { userId });
    });

    socket.on("stop_typing", ({ conversationId, userId }) => {
      socket.to(conversationId).emit("stop_typing", { userId });
    });

    socket.on("disconnect", () => {
      if (userId && userId !== "undefined") {
        delete userSocketMap[userId];
        io.emit("online_users", getOnlineUsers());
        console.log(`User disconnected: ${userId}`);
      }
    });
  });

  return io;
}
