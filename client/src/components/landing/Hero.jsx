import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Eye } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

export default function Hero() {
  const { authUser } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleStartChat() {
    navigate(authUser ? "/chat" : "/login");
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Logo / Brand */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="relative">
            <Shield className="w-12 h-12 text-neon-blue" />
            <Lock className="w-5 h-5 text-neon-purple absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <span className="text-2xl font-bold tracking-wider uppercase text-white">
            TriLock
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Communication
          <br />
          <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
            Beyond Encryption
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Three layers of protection. One seamless experience. TriLock combines
          encryption, obfuscation, and steganography to make your messages truly
          invisible.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleStartChat}
            className="group relative px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white text-lg transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25 hover:scale-105 cursor-pointer"
          >
            <span className="relative z-10">Start Secure Chat</span>
          </button>
          <a
            href="#features"
            className="px-8 py-4 border border-cyber-border rounded-lg font-semibold text-gray-300 hover:border-neon-blue/50 hover:text-neon-blue transition-all duration-300"
          >
            Learn More
          </a>
        </div>

        {/* Security badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-14 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-neon-green" />
            <span>AES-256-GCM Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-neon-purple" />
            <span>Multi-Layer Obfuscation</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-neon-blue" />
            <span>LSB Steganography</span>
          </div>
        </div>
      </div>
    </section>
  );
}
