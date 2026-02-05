import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.js";

export const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        const err = new Error('Unauthorized');
        (err as any).status = 401;
        return next(err);
    }

    const token = authHeader.split(" ")[1];
    try {
        const payload = verifyAccessToken(token);
        req.user = payload;
        return next();
    } catch (e) {
        const err = new Error('Unauthorized');
        (err as any).status = 401;
        return next(err);
    }
}