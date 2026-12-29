import { z } from 'zod';

const clubEventFields = z.object({
    title: z.string().trim().min(1, 'Title is missing.'),
    description: z.string().trim(),
    location: z.string().trim().min(1, 'Location is missing.'),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
});

export const createClubEventSchema = clubEventFields.refine(
    (clubEvent) =>
        !clubEvent.endDate || clubEvent.endDate > clubEvent.startDate,
    {
        message: 'The end date can not be before the start date.',
        path: ['endDate'],
    },
);
export type CreateClubEvent = z.infer<typeof createClubEventSchema>;

export const updateClubEventSchema = clubEventFields.partial();
export type UpdateClubEvent = z.infer<typeof updateClubEventSchema>;

export const registrationSchema = z.object({
    hasAccepted: z.boolean(),
});
export type Register = z.infer<typeof registrationSchema>;
