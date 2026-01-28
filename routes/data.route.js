import express from "express";
import { getData } from "../controller/data.controller.js";
import { rateLimiter } from "../middleware/rateLimit.js";

const router = express.Router();

router.get("/data", rateLimiter, getData);

export default router;
