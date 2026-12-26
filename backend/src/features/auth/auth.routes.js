import { Router } from "express";
import { getProfile, login, logout, register } from "./auth.controller.js";
import { requireAuth } from "../../shared/middlewares/auth.js";

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/me', requireAuth,getProfile);
router.post('/logout', requireAuth, logout);

export default router;