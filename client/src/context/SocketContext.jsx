import { createContext, useState, useEffect, useContext, useRef } from "react";
import { io } from "socket.io-client";
import { AuthContext } from "./AuthContext";

export const SocketContext = createContext();

export function SocketProvider({ children }) {
  const { authUser } = useContext(AuthContext);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socketRef = useRef(null);

  useEffect(() => {
    if (authUser) {
      const socket = io(undefined, {
        query: { userId: authUser._id },
        withCredentials: true,
      });
      socketRef.current = socket;

      socket.on("online_users", (users) => {
        setOnlineUsers(users);
      });

      return () => {
        socket.close();
        socketRef.current = null;
      };
    } else {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    }
  }, [authUser]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
}
