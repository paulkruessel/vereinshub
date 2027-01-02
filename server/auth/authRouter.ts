import { Router } from 'express';
import type { AuthService } from './authService';
import { loginSchema } from './authSchema';
import { isProduction, jwtSecret } from '../config';
import { validate } from '../shared/validate';
import { createRequireAuth } from './requireAuth';
import { createAuthRepo } from './authRepo';
import { prisma } from '../db';

export function createAuthRouter(service: AuthService) {
    const router = Router();
    const authRepo = createAuthRepo(prisma);
    const requireAuth = createRequireAuth(authRepo, jwtSecret);

    // POST Login User with Email and PW and receive a jwt
    router.post('/login', async (req, res) => {
        const loginData = validate(loginSchema, req.body);
        const { token, member } = await service.login(loginData);
        res.cookie('token', token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: isProduction,
            maxAge: 8 * 60 * 60 * 1000,
        });
        res.json(member);
    });

    // POST Logout User with existing JWT
    router.post('/logout', requireAuth, (req, res) => {
        res.clearCookie('token', {
            httpOnly: true,
            sameSite: 'lax',
            secure: isProduction,
        });
        res.status(204).end();
    });

    // GET whoami: get Member object of logged in member
    router.get('/whoami', requireAuth, (req, res) => {
        res.json(req.member);
    });

    return router;
}
