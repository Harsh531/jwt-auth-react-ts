import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err instanceof ZodError) {
        return res.status(400).json({
            message: 'Validation failed',
            errors: err.issues.map(issue => ({
                path: issue.path,
                message: issue.message,
            })),
        });
    }
    // If the error has an explicit status, use it (e.g., 401 Unauthorized)
    const status = typeof err === 'object' && err !== null && 'status' in err
        ? (err as any).status
        : 500;

    const message = typeof err === 'object' && err !== null && 'message' in err
        ? (err as any).message
        : 'Internal Server Error';

    return res.status(status).json({
        message,
    });
}