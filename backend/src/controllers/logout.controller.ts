import { Request, Response } from "express";

export const logout = (_req: Request, res: Response) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production' // true in prod
    });

    res.status(200).json({ message : "Logged out successfully"})
}