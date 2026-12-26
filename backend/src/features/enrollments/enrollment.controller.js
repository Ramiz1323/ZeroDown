import { env } from "../../config/env.js";
import { getIO } from "../../socket/index.js";
import { Course } from "../courses/course.model.js";
import { Enrollment } from "./enrollments.model.js";

export async function enrollInCourse(req, res, next) {
  try {
    const { courseId } = req.body;
    if (!mongoose.isValidObjectId(courseId)) {
      return res.status(400).json({ error: "Course ID is required" });
    }

    const course = await Course.findById(courseId).lean();
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    const enrollment = await Enrollment.findOneAndUpdate(
      { userId: req.user.sub, courseId },
      { $setOnInsert: { userId: req.user.sub, courseId } },
      { upsert: true, new: true },
    );

    const io = getIO();

    if (io) {
      io.emit("server:notification", {
        type: "enrollment",
        fromInstance: env.instanceId,
        port: env.port,
        message: `${req.user.name} enrolled in course ${course.title}`,
        timestamp: new Date().toISOString(),
      });
    }

    return res.status(201).json({ instance: env.instanceId, enrollment });
  } catch (err) {
    return next(err);
  }
}

export async function myEnrollments(req, res, next) {
  try {
    const enrollments = await Enrollment.find({ userId: req.user.sub })
      .populate("courseId")
      .sort({ createdAt: -1 })
      .lean();
      
    return res.status(200).json({ instance: env.instanceId, enrollments });
  } catch (err) {
    return next(err);
  }
}
