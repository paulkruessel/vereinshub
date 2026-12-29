import { NotFoundError, ValidationError } from '../shared/error';
import type { ClubEventRepo } from './clubEventRepo';
import type { CreateClubEvent, UpdateClubEvent } from './clubEventSchema';

export function createClubEventService(repo: ClubEventRepo) {
    async function find(id: number) {
        const clubEvent = await repo.findById(id);
        if (!clubEvent)
            throw new NotFoundError(`Veranstaltung ${id} nicht gefunden`);
        return clubEvent;
    }

    return {
        list: () => repo.findAll(),
        find,
        create: async (data: CreateClubEvent, organizerId: number) =>
            repo.create(data, organizerId),
        remove: async (id: number) => {
            await find(id);
            await repo.delete(id);
        },
        update: async (id: number, data: UpdateClubEvent) => {
            const clubEvent = await find(id);
            const startDate = data.startDate ?? clubEvent.startDate;
            const endDate = data.endDate ?? clubEvent.endDate;
            if (endDate && endDate <= startDate) {
                throw new ValidationError(
                    'Das Ende muss nach dem Beginn liegen.',
                );
            }
            return repo.update(id, data);
        },
    };
}
export type ClubEventService = ReturnType<typeof createClubEventService>;
