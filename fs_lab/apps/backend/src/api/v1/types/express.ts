import { Request, Response, NextFunction } from "express";

export type MiddlewareFunction = (
    req: Request,
    res: Response,
    next: NextFunction
) => void;

declare global {
    namespace Express {
        interface Request {
            userId?: string | null;
        }
    }
}