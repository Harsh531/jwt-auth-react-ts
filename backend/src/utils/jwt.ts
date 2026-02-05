import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN as string;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;
const JWT_REFRESH_EXPIRES_IN = process.env.REFRESH_TOKEN_EXPIRES_IN as string;

export interface JwtPayload {
    userId: string;
}

export interface RefreshJwtPayload {
    userId: string;
}

export const signAccessToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });
};

export const verifyAccessToken = (token: string) : JwtPayload => {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
}

export const signRefreshToken = (payload : RefreshJwtPayload): string => {
    return jwt.sign(payload, JWT_REFRESH_SECRET, {
        expiresIn : JWT_REFRESH_EXPIRES_IN
    })
}

export const verifyRefreshToken = (token: string) : RefreshJwtPayload => {
    return jwt.verify(token, JWT_REFRESH_SECRET) as RefreshJwtPayload
}