import { Router } from "express";
import {
  getHealth,
  getInstanceInfo,
  getReadiness,
  getSlowResponse,
  triggerTestError,
} from "./system.controller.js";

const router = Router();

router.get("/instance", getInstanceInfo);
router.get("/health", getHealth);
router.get("/readiness", getReadiness);
router.get("/slow", getSlowResponse);
router.get("/test-error", triggerTestError);

export default router;
