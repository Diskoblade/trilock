import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, Lock, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!username || !password) {
      return toast.error("All fields are required");
    }
    setLoading(true);
    try {
      await login({ username, password });
      toast.success("Welcome back!");
      navigate("/chat");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-14">
      {/* Background effects */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-neon-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="bg-cyber-card border border-cyber-border rounded-2xl p-8">
          {/* Header */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-neon-blue" />
            <Lock className="w-4 h-4 text-neon-purple" />
          </div>
          <h1 className="text-2xl font-bold text-white text-center mb-1">
            Welcome Back
          </h1>
          <p className="text-gray-500 text-center mb-8">
            Enter your credentials to access secure chat
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 bg-transparent border-none cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Authenticating..." : "Login"}
            </button>
          </form>

          <p className="text-gray-500 text-center mt-6 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-neon-blue hover:text-neon-purple transition-colors"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
