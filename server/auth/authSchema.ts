import { z } from 'zod';

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .pipe(z.email('Invalid Email Adress')),
    password: z.string().min(1, 'Password is missing'),
});
export type Login = z.infer<typeof loginSchema>;
