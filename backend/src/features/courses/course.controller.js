import mongoose from "mongoose";
import { Course } from "./course.model.js";
import { env } from "../../config/env.js";

export async function listCourses(_req, res, next) {
  try {
    const courses = await Course.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ courses });
  } catch (err) {
    next(err);
  }
}

export async function getCourse(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid course id" });
    }
    const course = await Course.findById(req.params.id).lean();
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    return res.status(200).json({ instance: env.instanceId, course });
  } catch (err) {
    return next(err);
  }
}

export async function createCourse(req, res) {
  try {
    const { title, description, level, instructor } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res
        .status(400)
        .json({ message: "Title, description, and level are required" });
    }

    const course = await Course.create({
      title: title.trim(),
      description: description.trim(),
      level,
      instructor,
    });
    return res.status(201).json({ instance: env.instanceId, course });
  } catch (err) {
    return next(err);
  }
}

export async function updateCourse(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid course id" });
    }
    const { title, description, level, instructor } = req.body;

    const updates = {};

    if (title !== undefined) updates.title = String(title).trim();
    if (description !== undefined)
      updates.description = String(description).trim();
    if (level !== undefined) updates.level = level;
    if (instructor !== undefined)
      updates.instructor = String(instructor).trim();

    const course = await Course.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).lean();

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.status(200).json({ instance: env.instanceId, course });
  } catch (err) {
    return next(err);
  }
}

export async function deleteCourse(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid course id" });
    }

    const deleted = await Course.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res
      .status(200)
      .json({
        instance: env.instanceId,
        message: "Course deleted successfully",
        id: req.params.id,
      });
  } catch (err) {
    return next(err);
  }
}
