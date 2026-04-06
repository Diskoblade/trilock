import { useState, useRef } from "react";
import { Send } from "lucide-react";
import SecureControls from "./SecureControls";
import { secureApi } from "../../utils/api";
import toast from "react-hot-toast";

export default function MessageInput({ onSendMessage, conversationId }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const secureControlsRef = useRef(null);

  async function handleSend() {
    if (!text.trim() || sending) return;

    const secureMode = SecureControls.selectedMode;
    const passphrase = SecureControls.passphrase;

    if (secureMode) {
      // Secure send flow
      if (!passphrase) {
        return toast.error("Enter a passphrase for secure sending");
      }

      setSending(true);
      try {
        let messageData;

        if (secureMode === "encrypted") {
          const result = await secureApi.encrypt(text, passphrase);
          messageData = {
            conversationId,
            content: result.content,
            messageType: "encrypted",
            securityMeta: result.securityMeta,
          };
        } else if (secureMode === "obfuscated") {
          const result = await secureApi.obfuscate(text, passphrase);
          messageData = {
            conversationId,
            content: result.content,
            messageType: "obfuscated",
            securityMeta: result.securityMeta,
          };
        } else if (secureMode === "steganographic") {
          // Need carrier file from SecureControls
          const carrierFile = secureControlsRef.current;
          // We'll use the ref approach - but for now, trigger via the controls
          toast.error("Select a carrier image first");
          setSending(false);
          return;
        }

        await onSendMessage(messageData);
        setText("");
        // Reset secure controls
        SecureControls.handleSend?.(text);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setSending(false);
      }
    } else {
      // Plain send
      setSending(true);
      try {
        await onSendMessage({
          conversationId,
          content: text,
          messageType: "plain",
        });
        setText("");
      } catch (error) {
        toast.error(error.message);
      } finally {
        setSending(false);
      }
    }
  }

  async function handleSecureSend({ message, mode, passphrase, carrierFile }) {
    if (!text.trim()) return toast.error("Type a message first");

    setSending(true);
    try {
      let messageData;

      if (mode === "encrypted") {
        const result = await secureApi.encrypt(text, passphrase);
        messageData = {
          conversationId,
          content: result.content,
          messageType: "encrypted",
          securityMeta: result.securityMeta,
        };
      } else if (mode === "obfuscated") {
        const result = await secureApi.obfuscate(text, passphrase);
        messageData = {
          conversationId,
          content: result.content,
          messageType: "obfuscated",
          securityMeta: result.securityMeta,
        };
      } else if (mode === "steganographic") {
        if (!carrierFile) {
          toast.error("Select a carrier PNG image");
          setSending(false);
          return;
        }
        const result = await secureApi.embed(text, passphrase, carrierFile);
        messageData = {
          conversationId,
          content: `[Steganographic message]`,
          messageType: "steganographic",
          securityMeta: result.securityMeta,
        };
      }

      await onSendMessage(messageData);
      setText("");
    } catch (error) {
      toast.error(error.message);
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
        onSecureSend={handleSecureSend}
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
