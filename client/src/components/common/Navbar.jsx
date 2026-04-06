import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, Lock, LogOut, MessageSquare } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { authUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cyber-dark/80 backdrop-blur-md border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="relative">
            <Shield className="w-7 h-7 text-neon-blue" />
            <Lock className="w-3 h-3 text-neon-purple absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <span className="text-lg font-bold tracking-wider text-white uppercase">
            TriLock
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {authUser ? (
            <>
              <Link
                to="/chat"
                className="flex items-center gap-2 text-gray-300 hover:text-neon-blue transition-colors no-underline"
              >
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Chat</span>
              </Link>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <img
                  src={authUser.profilePic}
                  alt=""
                  className="w-7 h-7 rounded-full bg-cyber-border"
                />
                <span className="hidden sm:inline">{authUser.fullName}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-gray-400 hover:text-red-400 transition-colors cursor-pointer bg-transparent border-none"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition-colors no-underline"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white text-sm font-medium hover:opacity-90 transition-opacity no-underline"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
