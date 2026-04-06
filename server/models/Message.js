import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    messageType: {
      type: String,
      enum: ["plain", "encrypted", "obfuscated", "steganographic"],
      default: "plain",
    },
    securityMeta: {
      encryptionAlgo: String,
      iv: String,
      authTag: String,
      obfuscationMethod: String,
      stegoImageUrl: String,
      originalImageHash: String,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);
export default Message;
