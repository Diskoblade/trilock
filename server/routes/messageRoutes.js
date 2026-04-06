import express from "express";
import {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage,
} from "../controllers/messageController.js";
import protectRoute from "../middleware/auth.js";

const router = express.Router();

router.get("/conversations", protectRoute, getConversations);
router.post("/conversations", protectRoute, getOrCreateConversation);
router.get("/:conversationId", protectRoute, getMessages);
router.post("/", protectRoute, sendMessage);

export default router;
