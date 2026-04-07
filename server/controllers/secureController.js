import path from "path";
import { encrypt, decrypt } from "../../services/encryption.js";
import { obfuscate, deobfuscate } from "../../services/obfuscation.js";
import { embed, extract } from "../../services/steganography.js";
import { UPLOADS_DIR } from "../middleware/upload.js";

export const encryptMessage = async (req, res) => {
  try {
    const { message, passphrase } = req.body;
    if (!message || !passphrase) {
      return res
        .status(400)
        .json({ error: "Message and passphrase are required" });
    }

    const encrypted = encrypt(message, passphrase);
    res.status(200).json({
      content: JSON.stringify(encrypted),
      messageType: "encrypted",
      securityMeta: {
        encryptionAlgo: encrypted.algorithm,
        iv: encrypted.iv,
        authTag: encrypted.authTag,
      },
    });
  } catch (error) {
    console.error("Encrypt error:", error.message);
    res.status(500).json({ error: "Encryption failed" });
  }
};

export const decryptMessage = async (req, res) => {
  try {
    const { content, passphrase } = req.body;
    if (!content || !passphrase) {
      return res
        .status(400)
        .json({ error: "Content and passphrase are required" });
    }

    const encryptedData = JSON.parse(content);
    const decrypted = decrypt(encryptedData, passphrase);
    res.status(200).json({ message: decrypted });
  } catch (error) {
    console.error("Decrypt error:", error.message);
    res.status(400).json({ error: "Decryption failed - wrong passphrase or corrupted data" });
  }
};

export const obfuscateMessage = async (req, res) => {
  try {
    const { message, passphrase } = req.body;
    if (!message || !passphrase) {
      return res
        .status(400)
        .json({ error: "Message and passphrase are required" });
    }

    // First encrypt, then obfuscate
    const encrypted = encrypt(message, passphrase);
    const encryptedStr = JSON.stringify(encrypted);
    const obfuscated = obfuscate(encryptedStr);

    res.status(200).json({
      content: obfuscated,
      messageType: "obfuscated",
      securityMeta: {
        encryptionAlgo: encrypted.algorithm,
        obfuscationMethod: "base64-shift-reverse",
      },
    });
  } catch (error) {
    console.error("Obfuscate error:", error.message);
    res.status(500).json({ error: "Obfuscation failed" });
  }
};

export const deobfuscateMessage = async (req, res) => {
  try {
    const { content, passphrase } = req.body;
    if (!content || !passphrase) {
      return res
        .status(400)
        .json({ error: "Content and passphrase are required" });
    }

    // First deobfuscate, then decrypt
    const deobfuscated = deobfuscate(content);
    const encryptedData = JSON.parse(deobfuscated);
    const decrypted = decrypt(encryptedData, passphrase);

    res.status(200).json({ message: decrypted });
  } catch (error) {
    console.error("Deobfuscate error:", error.message);
    res.status(400).json({ error: "Deobfuscation failed - wrong passphrase or corrupted data" });
  }
};

export const embedInImage = async (req, res) => {
  try {
    const { message, passphrase } = req.body;
    const carrierFile = req.file;

    if (!message || !passphrase || !carrierFile) {
      return res
        .status(400)
        .json({ error: "Message, passphrase, and carrier image are required" });
    }

    // Full pipeline: encrypt → obfuscate → embed
    const encrypted = encrypt(message, passphrase);
    const encryptedStr = JSON.stringify(encrypted);
    const obfuscated = obfuscate(encryptedStr);

    const outputFilename = `stego-${Date.now()}.png`;
    const outputPath = path.join(UPLOADS_DIR, outputFilename);

    const result = await embed(carrierFile.path, obfuscated, outputPath);

    res.status(200).json({
      stegoImageUrl: `/uploads/${outputFilename}`,
      payloadSize: result.payloadSize,
      imageHash: result.imageHash,
      messageType: "steganographic",
      securityMeta: {
        encryptionAlgo: "aes-256-gcm",
        obfuscationMethod: "base64-shift-reverse",
        stegoImageUrl: `/uploads/${outputFilename}`,
        originalImageHash: result.imageHash,
      },
    });
  } catch (error) {
    console.error("Embed error:", error.message);
    res.status(500).json({ error: error.message || "Steganographic embedding failed" });
  }
};

export const extractFromImage = async (req, res) => {
  try {
    const { passphrase } = req.body;
    const stegoFile = req.file;

    if (!passphrase || !stegoFile) {
      return res
        .status(400)
        .json({ error: "Passphrase and stego image are required" });
    }

    // Full reverse pipeline: extract → deobfuscate → decrypt
    const extracted = await extract(stegoFile.path);
    const deobfuscated = deobfuscate(extracted);
    const encryptedData = JSON.parse(deobfuscated);
    const decrypted = decrypt(encryptedData, passphrase);

    res.status(200).json({ message: decrypted });
  } catch (error) {
    console.error("Extract error:", error.message);
    res.status(400).json({ error: "Extraction failed - wrong passphrase or no hidden data" });
  }
};
