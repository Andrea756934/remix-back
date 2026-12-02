import { NextFunction, Request, Response } from "express";

export class SamePasswordError extends Error {
    constructor() {
        super();
        this.name = 'Same Password Error';
        this.message = 'You cannot use the same password';
    }
}

export const SamePasswordHandler = async (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SamePasswordError) {
        res.status(400);
        res.json({
            error: err.name,
            message: err.message
        });
    } else {
        next(err);
    }
}