import express from "express";
import { getUsers, searchUsers } from "../controllers/userController.js";
import protectRoute from "../middleware/auth.js";

const router = express.Router();

router.get("/", protectRoute, getUsers);
router.get("/search", protectRoute, searchUsers);

export default router;
