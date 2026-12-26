import { Router } from "express";
import { requireAuth } from "../../shared/middlewares/auth.js";
import { enrollInCourse, myEnrollments } from "./enrollment.controller.js";

const router = Router();

router.post("/", requireAuth, enrollInCourse);
router.get("/me", requireAuth, myEnrollments);

export default router;