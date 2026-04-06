import { useState, useRef } from "react";
import { Lock, Shuffle, Image, X, ChevronUp, ChevronDown } from "lucide-react";

export default function SecureControls({ onSecureSend, disabled }) {
  const [expanded, setExpanded] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [selectedMode, setSelectedMode] = useState(null);
  const [carrierFile, setCarrierFile] = useState(null);
  const fileInputRef = useRef(null);

  const modes = [
    {
      id: "encrypted",
      icon: Lock,
      label: "Encrypt",
      color: "text-neon-blue",
      hoverBg: "hover:bg-neon-blue/10",
      activeBg: "bg-neon-blue/20",
    },
    {
      id: "obfuscated",
      icon: Shuffle,
      label: "Encrypt + Obfuscate",
      color: "text-neon-purple",
      hoverBg: "hover:bg-neon-purple/10",
      activeBg: "bg-neon-purple/20",
    },
    {
      id: "steganographic",
      icon: Image,
      label: "Hide in Image",
      color: "text-neon-green",
      hoverBg: "hover:bg-neon-green/10",
      activeBg: "bg-neon-green/20",
    },
  ];

  function handleModeSelect(modeId) {
    if (selectedMode === modeId) {
      setSelectedMode(null);
      setCarrierFile(null);
    } else {
      setSelectedMode(modeId);
      if (modeId === "steganographic") {
        fileInputRef.current?.click();
      }
    }
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "image/png") {
        alert("Only PNG files are allowed");
        return;
      }
      setCarrierFile(file);
    }
  }

  function handleSend(messageText) {
    if (!selectedMode) return false;
    if (!passphrase) return false;

    onSecureSend({
      message: messageText,
      mode: selectedMode,
      passphrase,
      carrierFile: selectedMode === "steganographic" ? carrierFile : null,
    });

    // Reset after send
    setPassphrase("");
    setSelectedMode(null);
    setCarrierFile(null);
    return true;
  }

  // Expose handleSend and state to parent
  SecureControls.handleSend = handleSend;
  SecureControls.selectedMode = selectedMode;
  SecureControls.passphrase = passphrase;

  return (
    <div className="border-t border-cyber-border bg-cyber-card/50">
      {/* Toggle button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-2 py-2 text-xs text-gray-500 hover:text-neon-blue transition-colors bg-transparent border-none cursor-pointer"
      >
        <Lock className="w-3.5 h-3.5" />
        Secure Send
        {expanded ? (
          <ChevronDown className="w-3.5 h-3.5" />
        ) : (
          <ChevronUp className="w-3.5 h-3.5" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-3 space-y-3">
          {/* Mode selection */}
          <div className="flex gap-2">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => handleModeSelect(mode.id)}
                disabled={disabled}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border-none ${
                  selectedMode === mode.id
                    ? `${mode.activeBg} ${mode.color}`
                    : `bg-cyber-card ${mode.color}/60 ${mode.hoverBg}`
                } disabled:opacity-50`}
              >
                <mode.icon className="w-3.5 h-3.5" />
                {mode.label}
              </button>
            ))}
          </div>

          {/* Passphrase input (shown when a mode is selected) */}
          {selectedMode && (
            <div className="space-y-2">
              <input
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Enter passphrase (shared secret)"
                className="w-full px-3 py-2 bg-cyber-darker border border-cyber-border rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50"
              />

              {/* File upload for stego */}
              {selectedMode === "steganographic" && (
                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-2 bg-cyber-card border border-cyber-border rounded-lg text-xs text-gray-400 hover:text-neon-green hover:border-neon-green/30 transition-colors cursor-pointer"
                  >
                    <Image className="w-3.5 h-3.5" />
                    {carrierFile ? carrierFile.name : "Select carrier PNG image"}
                  </button>
                  {carrierFile && (
                    <button
                      onClick={() => setCarrierFile(null)}
                      className="text-gray-500 hover:text-red-400 bg-transparent border-none cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}

              {!passphrase && (
                <p className="text-xs text-yellow-500/70">
                  Both sender and recipient need this passphrase to read the message
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
