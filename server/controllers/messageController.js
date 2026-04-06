import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import { getReceiverSocketId } from "../socket/socket.js";

export const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;
    const conversations = await Conversation.find({
      participants: userId,
    })
      .populate("participants", "-password")
      .sort({ updatedAt: -1 });

    res.status(200).json(conversations);
  } catch (error) {
    console.error("GetConversations error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getOrCreateConversation = async (req, res) => {
  try {
    const { receiverId } = req.body;
    const senderId = req.user._id;

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    }).populate("participants", "-password");

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
      conversation = await conversation.populate("participants", "-password");
    }

    res.status(200).json(conversation);
  } catch (error) {
    console.error("GetOrCreateConversation error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await Message.find({ conversationId })
      .populate("sender", "-password")
      .sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error("GetMessages error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { conversationId, content, messageType, securityMeta } = req.body;
    const senderId = req.user._id;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }

    if (!conversation.participants.includes(senderId)) {
      return res
        .status(403)
        .json({ error: "Not a participant of this conversation" });
    }

    const newMessage = new Message({
      conversationId,
      sender: senderId,
      content,
      messageType: messageType || "plain",
      securityMeta: securityMeta || {},
    });

    // Update conversation's last message
    conversation.lastMessage = {
      text:
        messageType === "plain"
          ? content.substring(0, 50)
          : `[${messageType} message]`,
      sender: senderId,
      timestamp: new Date(),
    };

    await Promise.all([newMessage.save(), conversation.save()]);

    const populatedMessage = await Message.findById(newMessage._id).populate(
      "sender",
      "-password"
    );

    // Emit via socket to the receiver
    const receiverId = conversation.participants.find(
      (p) => p.toString() !== senderId.toString()
    );
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      req.app.get("io").to(receiverSocketId).emit("receive_message", {
        message: populatedMessage,
        conversationId,
      });
    }

    res.status(201).json(populatedMessage);
  } catch (error) {
    console.error("SendMessage error:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
