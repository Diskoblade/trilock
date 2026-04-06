import { Lock, Shuffle, Image, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Lock,
    step: "01",
    title: "Encrypt",
    subtitle: "AES-256-GCM",
    description:
      "Your message is encrypted with military-grade AES-256-GCM using a passphrase-derived key. The ciphertext is authenticated to prevent tampering.",
    color: "neon-blue",
    example: {
      input: '"Meet at the safe house at midnight"',
      output: "a7f3b2c1...d4e5f6 + auth tag",
    },
  },
  {
    icon: Shuffle,
    step: "02",
    title: "Obfuscate",
    subtitle: "Multi-Transform",
    description:
      "The encrypted data undergoes Base64 encoding, character shifting with a rotating key, and reversal — making the ciphertext unrecognizable even as encrypted data.",
    color: "neon-purple",
    example: {
      input: "a7f3b2c1...d4e5f6",
      output: "¤§©ÊÎÑ×Ø...ÿ",
    },
  },
  {
    icon: Image,
    step: "03",
    title: "Hide",
    subtitle: "LSB Steganography",
    description:
      "The obfuscated payload is embedded into the least significant bits of an ordinary PNG image. The image looks identical — but carries your secret.",
    color: "neon-green",
    example: {
      input: "¤§©ÊÎÑ×Ø...ÿ",
      output: "landscape.png (looks normal)",
    },
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-cyber-darker/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            The TriLock{" "}
            <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-green bg-clip-text text-transparent">
              Pipeline
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three layers of protection, applied in sequence. Each layer
            independently secures your data.
          </p>
        </div>

        {/* Pipeline visualization */}
        <div className="flex flex-col lg:flex-row items-stretch gap-6">
          {steps.map((step, index) => (
            <div key={step.step} className="flex-1 flex items-stretch">
              <div
                className={`flex-1 relative p-8 rounded-2xl bg-cyber-card border border-${step.color}/20 hover:border-${step.color}/40 transition-all duration-300`}
              >
                {/* Step number */}
                <div
                  className={`text-${step.color}/30 text-6xl font-bold absolute top-4 right-6`}
                >
                  {step.step}
                </div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-${step.color}/10 flex items-center justify-center mb-6`}
                >
                  <step.icon className={`w-7 h-7 text-${step.color}`} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">
                  {step.title}
                </h3>
                <p className={`text-sm text-${step.color} font-mono mb-4`}>
                  {step.subtitle}
                </p>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {step.description}
                </p>

                {/* Example transformation */}
                <div className="bg-cyber-darker/80 rounded-lg p-4 text-sm font-mono">
                  <div className="text-gray-500 mb-1">Input:</div>
                  <div className="text-gray-300 mb-3 break-all">
                    {step.example.input}
                  </div>
                  <div className="text-gray-500 mb-1">Output:</div>
                  <div className={`text-${step.color} break-all`}>
                    {step.example.output}
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex items-center px-2">
                  <ArrowRight className="w-6 h-6 text-gray-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
