import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { AuthRepo } from './authRepo';
import type { Login } from './authSchema';
import { UnauthorizedError } from '../shared/error';

export function createAuthService(repo: AuthRepo, jwtSecret: string) {
    return {
        login: async (data: Login) => {
            const memberToLogin = await repo.findByEmail(data.email);
            if (!memberToLogin)
                throw new UnauthorizedError(`Wrong E-Mail or Password`);

            const { passwordHash, ...member } = memberToLogin;
            const isValid = await bcrypt.compare(data.password, passwordHash);
            if (!isValid)
                throw new UnauthorizedError(`Wrong E-Mail or Password`);

            const token = jwt.sign({ sub: String(member.id) }, jwtSecret, {
                expiresIn: '8h',
            });
            return { token, member };
        },
    };
}
export type AuthService = ReturnType<typeof createAuthService>;
