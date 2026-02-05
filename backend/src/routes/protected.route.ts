import { Request, Response, Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/me", authMiddleware, (req: Request, res: Response) => {
    res.json({
        message : "Protected data",
        user: req.user
    })
}) 

export default router;