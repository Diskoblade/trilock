import express from "express";
import {
  encryptMessage,
  decryptMessage,
  obfuscateMessage,
  deobfuscateMessage,
  embedInImage,
  extractFromImage,
} from "../controllers/secureController.js";
import protectRoute from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/encrypt", protectRoute, encryptMessage);
router.post("/decrypt", protectRoute, decryptMessage);
router.post("/obfuscate", protectRoute, obfuscateMessage);
router.post("/deobfuscate", protectRoute, deobfuscateMessage);
router.post("/embed", protectRoute, upload.single("carrierImage"), embedInImage);
router.post("/extract", protectRoute, upload.single("stegoImage"), extractFromImage);

export default router;
