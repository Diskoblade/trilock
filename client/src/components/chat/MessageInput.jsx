import { useState, useRef } from "react";
import { Send } from "lucide-react";
import SecureControls from "./SecureControls";
import { secureApi } from "../../utils/api";
import toast from "react-hot-toast";

export default function MessageInput({ onSendMessage, conversationId }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  // Use a ref to read SecureControls state without stale closures
  const secureStateRef = useRef({ mode: null, passphrase: "", carrierFile: null });

  // Callback from SecureControls whenever its state changes
  function handleSecureStateChange({ mode, passphrase, carrierFile }) {
    secureStateRef.current = { mode, passphrase, carrierFile };
  }

  async function handleSend() {
    const msg = text.trim();
    if (!msg || sending) return;

    const { mode, passphrase, carrierFile } = secureStateRef.current;

    // Plain message — no secure mode selected
    if (!mode) {
      setSending(true);
      try {
        await onSendMessage({
          conversationId,
          content: msg,
          messageType: "plain",
        });
        setText("");
      } catch (error) {
        toast.error(error.message || "Failed to send message");
      } finally {
        setSending(false);
      }
      return;
    }

    // Secure send — need passphrase
    if (!passphrase) {
      return toast.error("Enter a passphrase for secure sending");
    }

    setSending(true);
    try {
      let messageData;

      if (mode === "encrypted") {
        const result = await secureApi.encrypt(msg, passphrase);
        messageData = {
          conversationId,
          content: result.content,
          messageType: "encrypted",
          securityMeta: result.securityMeta,
        };
      } else if (mode === "obfuscated") {
        const result = await secureApi.obfuscate(msg, passphrase);
        messageData = {
          conversationId,
          content: result.content,
          messageType: "obfuscated",
          securityMeta: result.securityMeta,
        };
      } else if (mode === "steganographic") {
        if (!carrierFile) {
          toast.error("Select a carrier PNG image first");
          setSending(false);
          return;
        }
        const result = await secureApi.embed(msg, passphrase, carrierFile);
        messageData = {
          conversationId,
          content: "[Steganographic message]",
          messageType: "steganographic",
          securityMeta: result.securityMeta,
        };
      }

      await onSendMessage(messageData);
      setText("");
    } catch (error) {
      console.error("Secure send error:", error);
      toast.error(error.message || "Secure send failed");
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div>
      <SecureControls
        onStateChange={handleSecureStateChange}
        disabled={sending || !text.trim()}
      />
      <div className="p-4 bg-chat-input border-t border-cyber-border">
        <div className="flex items-end gap-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            rows={1}
            className="flex-1 px-4 py-3 bg-cyber-card border border-cyber-border rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/30 transition-colors resize-none"
            style={{ maxHeight: "120px" }}
          />
          <button
            onClick={handleSend}
            disabled={sending || !text.trim()}
            className="p-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl text-white transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer border-none shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
