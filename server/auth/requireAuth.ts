import { UnauthorizedError } from '../shared/error';
import type { AuthRepo } from './authRepo';
import jwt from 'jsonwebtoken';
import type { Member } from '../generated/prisma/client';
import type { NextFunction, Request, Response } from 'express';

declare module 'express-serve-static-core' {
    interface Request {
        member: Omit<Member, 'passwordHash'>;
    }
}

function readMemberId(token: string, jwtSecret: string): number {
    try {
        const payload = jwt.verify(token, jwtSecret);
        return Number(payload.sub);
    } catch {
        throw new UnauthorizedError('Bitte melde dich an.');
    }
}

export function createRequireAuth(repo: AuthRepo, jwtSecret: string) {
    return async (req: Request, res: Response, next: NextFunction) => {
        const token = req.cookies.token;
        if (!token) throw new UnauthorizedError('Please log in');

        const memberId = readMemberId(token, jwtSecret);
        const member = await repo.findById(memberId);
        if (!member) throw new UnauthorizedError('Bitte melde dich an.');

        req.member = member;
        next();
    };
}
