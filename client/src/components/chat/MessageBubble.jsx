import { useState } from "react";
import {
  Lock,
  Shuffle,
  Image,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { secureApi } from "../../utils/api";
import toast from "react-hot-toast";

const typeConfig = {
  encrypted: {
    icon: Lock,
    label: "Encrypted",
    color: "text-neon-blue",
    bgColor: "bg-neon-blue/10",
  },
  obfuscated: {
    icon: Shuffle,
    label: "Encrypted + Obfuscated",
    color: "text-neon-purple",
    bgColor: "bg-neon-purple/10",
  },
  steganographic: {
    icon: Image,
    label: "Hidden in Image",
    color: "text-neon-green",
    bgColor: "bg-neon-green/10",
  },
};

export default function MessageBubble({ message, isOwn }) {
  const [revealedText, setRevealedText] = useState(null);
  const [passphrase, setPassphrase] = useState("");
  const [showDecrypt, setShowDecrypt] = useState(false);
  const [decrypting, setDecrypting] = useState(false);

  const isSecure = message.messageType !== "plain";
  const config = typeConfig[message.messageType];

  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  async function handleReveal() {
    if (!passphrase) return toast.error("Enter the passphrase");
    setDecrypting(true);
    try {
      let result;
      if (message.messageType === "encrypted") {
        result = await secureApi.decrypt(message.content, passphrase);
      } else if (message.messageType === "obfuscated") {
        result = await secureApi.deobfuscate(message.content, passphrase);
      } else if (message.messageType === "steganographic") {
        // For stego, we need to fetch the image and send it for extraction
        const imageUrl = message.securityMeta?.stegoImageUrl;
        if (!imageUrl) {
          toast.error("No steganographic image found in this message");
          setDecrypting(false);
          return;
        }
        console.log("Fetching stego image from:", imageUrl);
        const response = await fetch(imageUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch stego image (${response.status})`);
        }
        const blob = await response.blob();
        const file = new File([blob], "stego.png", { type: "image/png" });
        result = await secureApi.extract(passphrase, file);
      }
      if (result?.message) {
        setRevealedText(result.message);
        setShowDecrypt(false);
      } else {
        toast.error("Could not decrypt message");
      }
    } catch (error) {
      console.error("Reveal error:", error);
      toast.error(error.message || "Failed to reveal message");
    } finally {
      setDecrypting(false);
    }
  }

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
          isOwn
            ? "bg-msg-sent text-white rounded-br-md"
            : "bg-msg-received text-gray-200 rounded-bl-md"
        }`}
      >
        {/* Secure message badge */}
        {isSecure && config && (
          <div
            className={`flex items-center gap-1.5 mb-2 text-xs ${config.color}`}
          >
            <config.icon className="w-3.5 h-3.5" />
            <span className="font-medium">{config.label}</span>
          </div>
        )}

        {/* Message content */}
        {revealedText ? (
          <div>
            <div className="flex items-center gap-1.5 text-xs text-neon-green mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Decrypted</span>
            </div>
            <p className="text-sm leading-relaxed">{revealedText}</p>
          </div>
        ) : isSecure ? (
          <div>
            {/* Stego image preview */}
            {message.messageType === "steganographic" &&
              message.securityMeta?.stegoImageUrl && (
                <img
                  src={message.securityMeta.stegoImageUrl}
                  alt="Stego image"
                  className="max-w-full rounded-lg mb-2 max-h-48 object-cover"
                />
              )}

            <p className="text-sm text-gray-400 font-mono break-all">
              {message.content.length > 80
                ? message.content.substring(0, 80) + "..."
                : message.content}
            </p>

            {/* Reveal button */}
            {!showDecrypt ? (
              <button
                onClick={() => setShowDecrypt(true)}
                className="mt-2 flex items-center gap-1.5 text-xs text-neon-blue hover:text-neon-purple transition-colors bg-transparent border-none cursor-pointer p-0"
              >
                <Eye className="w-3.5 h-3.5" />
                Reveal Message
              </button>
            ) : (
              <div className="mt-2 flex gap-2">
                <input
                  type="password"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="Passphrase"
                  className="flex-1 px-3 py-1.5 bg-cyber-darker border border-cyber-border rounded text-xs text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50"
                  onKeyDown={(e) => e.key === "Enter" && handleReveal()}
                />
                <button
                  onClick={handleReveal}
                  disabled={decrypting}
                  className="px-3 py-1.5 bg-neon-blue/20 text-neon-blue rounded text-xs font-medium hover:bg-neon-blue/30 transition-colors cursor-pointer border-none disabled:opacity-50"
                >
                  {decrypting ? "..." : "Reveal"}
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm leading-relaxed">{message.content}</p>
        )}

        {/* Timestamp */}
        <p
          className={`text-[10px] mt-1 ${
            isOwn ? "text-blue-300/60" : "text-gray-500"
          } text-right`}
        >
          {time}
        </p>
      </div>
    </div>
  );
}
