import type { NextFunction, Request, Response } from 'express';
import {
    ConflictError,
    ForbiddenError,
    NotFoundError,
    UnauthorizedError,
    ValidationError,
} from './error';

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
) {
    if (res.headersSent) return next(err);

    let status = 500;
    let title = 'Internal Error';
    let detail = 'Something went wrong.';

    if (err instanceof SyntaxError) {
        status = 400;
        title = 'Syntax Error';
        detail = 'JSON is invalid.';
    } else if (err instanceof UnauthorizedError) {
        status = 401;
        title = 'Unauthorized';
        detail = err.message;
    } else if (err instanceof ForbiddenError) {
        status = 403;
        title = 'Forbidden';
        detail = err.message;
    } else if (err instanceof NotFoundError) {
        status = 404;
        title = 'Not Found';
        detail = err.message;
    } else if (err instanceof ConflictError) {
        status = 409;
        title = 'Conflict';
        detail = err.message;
    } else if (err instanceof ValidationError) {
        status = 422;
        title = 'Validation Error';
        detail = err.message;
    } else {
        console.error(err);
    }

    res.status(status).type('application/problem+json').json({
        status,
        title,
        detail,
        type: 'about:blank',
        instance: req.originalUrl,
    });
}
