import { Router } from "express";
import { refreshAccessToken } from "../controllers/refresh.controller.js";

const router = Router();

router.get("/refresh", refreshAccessToken);

export default router;