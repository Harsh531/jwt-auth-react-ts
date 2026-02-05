import { Schema, model, Document } from "mongoose"
import { User } from "../types/user.types.js"

export interface UserDocument extends User, Document { }

const userSchema = new Schema<UserDocument>({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps : true
});

export const UserModel = model<UserDocument>("User", userSchema);