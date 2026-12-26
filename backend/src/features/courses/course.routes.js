import { Router } from "express";
import { requireAuth } from "../../shared/middlewares/auth.js";
import {
  createCourse,
  deleteCourse,
  getCourse,
  listCourses,
  updateCourse,
} from "./course.controller.js";

const router = Router();

router.get("/", listCourses);
router.get("/:id", getCourse);
router.post("/", requireAuth, createCourse);
router.patch("/:id", requireAuth, updateCourse);
router.delete("/:id", requireAuth, deleteCourse);

export default router;