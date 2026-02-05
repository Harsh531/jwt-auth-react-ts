import { Request, Response } from "express"
import { loginUser, registerUser } from "../services/auth.service.js"

export const register = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    // console.log(req.body, "body")

    const user = await registerUser(email, password);

    res.status(201).json({
        message: "User registered successfully",
        user
    });
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(200).json({
        message: "Login successful",
        accessToken: result.accessToken,
        user: result.user
    })
}