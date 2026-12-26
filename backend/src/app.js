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

  app.use("/api", systemRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api/courses", courseRoutes);
  //   app.use("/api/enrollments", );
  //   app.use("/api/uploads", );

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
