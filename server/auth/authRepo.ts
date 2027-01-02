import type { PrismaClient } from '../generated/prisma/client';

export function createAuthRepo(prisma: PrismaClient) {
    return {
        async findByEmail(email: string) {
            const result = await prisma.member.findUnique({ where: { email } });
            return result;
        },
        async findById(id: number) {
            const result = await prisma.member.findUnique({
                where: { id },
                omit: { passwordHash: true },
            });
            return result;
        },
    };
}
export type AuthRepo = ReturnType<typeof createAuthRepo>;
