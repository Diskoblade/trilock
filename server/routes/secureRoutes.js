import express from "express";
import multer from "multer";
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

// Wrap multer so upload errors return JSON instead of HTML
const uploadSingle = (field) => (req, res, next) => {
  upload.single(field)(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    }
    if (err) {
      return res.status(400).json({ error: err.message || "Upload failed" });
    }
    next();
  });
};

router.post("/encrypt", protectRoute, encryptMessage);
router.post("/decrypt", protectRoute, decryptMessage);
router.post("/obfuscate", protectRoute, obfuscateMessage);
router.post("/deobfuscate", protectRoute, deobfuscateMessage);
router.post("/embed", protectRoute, uploadSingle("carrierImage"), embedInImage);
router.post("/extract", protectRoute, uploadSingle("stegoImage"), extractFromImage);

export default router;
