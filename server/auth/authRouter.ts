import { Router } from 'express';
import type { AuthService } from './authService';
import { loginSchema } from './authSchema';
import { isProduction } from '../config';
import { validate } from '../shared/validate';

export function createAuthRouter(service: AuthService) {
    const router = Router();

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

    return router;
}
