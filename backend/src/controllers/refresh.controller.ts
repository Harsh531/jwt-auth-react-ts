import { Request, Response } from "express";
import { verifyRefreshToken, signAccessToken } from "../utils/jwt.js";

export const refreshAccessToken = (req: Request, res: Response) => {
    const token = req.cookies?.refreshToken;
    if (!token) {
        return res.status(401).json({ message: "No refresh token" })
    }

    const payload = verifyRefreshToken(token);

    const newAccessToken = signAccessToken({
        userId: payload.userId
    });

    res.json({
        accessToken: newAccessToken
    });
}