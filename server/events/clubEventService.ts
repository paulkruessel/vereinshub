import { NotFoundError, ValidationError } from '../shared/error';
import type { ClubEventRepo } from './clubEventRepo';
import type {
    CreateClubEvent,
    Register,
    UpdateClubEvent,
} from './clubEventSchema';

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
        register: async (eventId: number, memberId: number, data: Register) => {
            await find(eventId);
            const existing = await repo.findRegistration(eventId, memberId);
            await repo.setRegistration(eventId, memberId, data);
            return { clubEvent: await find(eventId), created: !existing };
        },
    };
}
export type ClubEventService = ReturnType<typeof createClubEventService>;
