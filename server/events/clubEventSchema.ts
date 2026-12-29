import { z } from 'zod';

export const createClubEventSchema = z
    .object({
        title: z.string().trim().min(1, 'Title is missing.'),
        description: z.string().trim(),
        location: z.string().trim().min(1, 'Location is missing.'),
        startDate: z.coerce.date(),
        endDate: z.coerce.date().optional(),
    })
    .refine(
        (clubEvent) =>
            !clubEvent.endDate || clubEvent.endDate > clubEvent.startDate,
        {
            message: 'The end date can not be before the start date.',
            path: ['endDate'],
        },
    );

export type CreateClubEvent = z.infer<typeof createClubEventSchema>;
