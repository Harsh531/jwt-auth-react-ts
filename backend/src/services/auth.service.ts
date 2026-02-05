import bcrypt from 'bcrypt';
import { UserModel } from '../models/user.model.js';
import { signAccessToken, signRefreshToken } from '../utils/jwt.js';

export const registerUser = async (
    email: string,
    password: string
) => {
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
        throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await UserModel.create({
        email,
        password: hashedPassword
    })

    return {
        id: user._id,
        email: user.email
    }
}

export const loginUser = async (
    email: string,
    password: string
) => {
    const user = await UserModel.findOne({ email });

    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }

    const accessToken = await signAccessToken({
        userId: user._id.toString()
    })

    const refreshToken = await signRefreshToken({
        userId: user._id.toString()
    })

    return {
        accessToken,
        refreshToken,
        user: {
            id: user._id,
            email: user.email
        }
    };
}