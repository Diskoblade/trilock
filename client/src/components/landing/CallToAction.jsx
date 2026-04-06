import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

export default function CallToAction() {
  const { authUser } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleStartChat() {
    navigate(authUser ? "/chat" : "/login");
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Glow effect behind the card */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-green/20 rounded-3xl blur-xl" />
          <div className="relative bg-cyber-card border border-cyber-border rounded-3xl p-12 md:p-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-neon-blue" />
              <Lock className="w-5 h-5 text-neon-purple" />
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Ready to Go Dark?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Start communicating with triple-layer protection. Your messages
              deserve more than just encryption.
            </p>

            <button
              onClick={handleStartChat}
              className="px-10 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white text-lg transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25 hover:scale-105 cursor-pointer"
            >
              Enter Secure Chat
            </button>

            <p className="text-gray-600 text-sm mt-6">
              No tracking. No logs. No compromises.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center text-gray-600 text-sm">
        <p>
          Built with TriLock Security Protocol &mdash; Encryption &bull;
          Obfuscation &bull; Steganography
        </p>
      </div>
    </section>
  );
}
