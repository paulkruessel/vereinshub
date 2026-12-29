import { NotFoundError } from '../shared/error';
import type { ClubEventRepo } from './clubEventRepo';
import type { CreateClubEvent } from './clubEventSchema';

export function createClubEventService(repo: ClubEventRepo) {
    return {
        list: () => repo.findAll(),
        find: async (id: number) => {
            const foundEvent = await repo.findById(id);
            if (!foundEvent)
                throw new NotFoundError(
                    `Could not find ClubEvent with id ${id}`,
                );
            return foundEvent;
        },
        create: async (data: CreateClubEvent, organizerId: number) =>
            repo.create(data, organizerId),
    };
}
export type ClubEventService = ReturnType<typeof createClubEventService>;
