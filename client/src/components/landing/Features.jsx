import { Lock, Shuffle, Image, Zap, Shield, Users } from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Military-Grade Encryption",
    description:
      "AES-256-GCM encryption with PBKDF2 key derivation. Your messages are protected by the same standards used by governments.",
    color: "text-neon-blue",
    bgColor: "bg-neon-blue/10",
    borderColor: "border-neon-blue/20",
  },
  {
    icon: Shuffle,
    title: "Data Obfuscation",
    description:
      "An additional transformation layer that scrambles encrypted data, making pattern analysis virtually impossible.",
    color: "text-neon-purple",
    bgColor: "bg-neon-purple/10",
    borderColor: "border-neon-purple/20",
  },
  {
    icon: Image,
    title: "Steganographic Hiding",
    description:
      "Hide your messages inside ordinary images. No one can tell a secret is there — not even by looking at the file.",
    color: "text-neon-green",
    bgColor: "bg-neon-green/10",
    borderColor: "border-neon-green/20",
  },
  {
    icon: Zap,
    title: "Real-Time Messaging",
    description:
      "Instant message delivery powered by WebSockets. Secure doesn't mean slow — communicate in real time.",
    color: "text-neon-pink",
    bgColor: "bg-neon-pink/10",
    borderColor: "border-neon-pink/20",
  },
  {
    icon: Shield,
    title: "Zero Trust Architecture",
    description:
      "Messages are encrypted client-side. Even if the server is compromised, your data remains protected.",
    color: "text-neon-blue",
    bgColor: "bg-neon-blue/10",
    borderColor: "border-neon-blue/20",
  },
  {
    icon: Users,
    title: "Private Conversations",
    description:
      "One-to-one secure channels with persistent history. Your conversations stay between you and your recipient.",
    color: "text-neon-purple",
    bgColor: "bg-neon-purple/10",
    borderColor: "border-neon-purple/20",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Security That{" "}
            <span className="text-neon-blue">Goes Beyond</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Most apps encrypt your data. TriLock makes it invisible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`group p-6 rounded-xl bg-cyber-card border ${feature.borderColor} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1`}
            >
              <div
                className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
