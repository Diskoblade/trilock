import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, Lock, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { fullName, username, email, password, confirmPassword } = formData;

    if (!fullName || !username || !email || !password) {
      return toast.error("All fields are required");
    }
    if (password !== confirmPassword) {
      return toast.error("Passwords don't match");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }

    setLoading(true);
    try {
      await signup({ fullName, username, email, password });
      toast.success("Account created successfully!");
      navigate("/chat");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-14">
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-neon-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="bg-cyber-card border border-cyber-border rounded-2xl p-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-neon-blue" />
            <Lock className="w-4 h-4 text-neon-purple" />
          </div>
          <h1 className="text-2xl font-bold text-white text-center mb-1">
            Create Account
          </h1>
          <p className="text-gray-500 text-center mb-8">
            Join the most secure messaging platform
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors"
                placeholder="johndoe"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors pr-12"
                  placeholder="Min 6 characters"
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

            <div>
              <label className="block text-sm text-gray-400 mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-cyber-darker border border-cyber-border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 transition-colors"
                placeholder="Confirm your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="text-gray-500 text-center mt-6 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-neon-blue hover:text-neon-purple transition-colors"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
