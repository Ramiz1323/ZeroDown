import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { requestIdMiddleware } from "./shared/middlewares/requestId.js";
import {
  errorHandler,
  notFoundHandler,
} from "./shared/middlewares/errorHandler.js";
import cors from "cors";
import systemRoutes from "./features/system/system.routes.js";
import authRoutes from "./features/auth/auth.routes.js";
import courseRoutes from "./features/courses/course.routes.js";
import enrollmentRoutes from "./features/enrollments/enrollments.routes.js";
// import uploadRoutes from "./features/uploads/upload.routes.js";
import cookieParser from "cookie-parser";

export function createApp() {
  const app = express();

  app.set("trust proxy", true);

  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigin.split(",").map((origin) => origin.trim()),
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(requestIdMiddleware);
  app.use(cookieParser());

  app.use("/api", systemRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api/courses", courseRoutes);
  app.use("/api/enrollments", enrollmentRoutes);
  // app.use("/api/uploads", uploadRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
