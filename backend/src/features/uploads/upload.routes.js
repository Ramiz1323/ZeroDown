import { env } from "../../config/env.js";
import { requireAuth } from "../../shared/middlewares/auth.js";
import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import multer from "multer";

const router = Router();

// In shared/.env: UPLOAD_DIR=/var/www/my-app/shared/storage/uploads
fs.mkdirSync(env.uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, env.uploadDir),
  filename: (_req, file, cb) => {
    const safeName = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

router.post("/", requireAuth, upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  
  return res.status(201).json({
    instance: env.instanceId,
    file: {
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
    },
  });
});

export default router;
