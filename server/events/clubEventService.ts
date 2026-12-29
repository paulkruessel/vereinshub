import { NotFoundError } from '../shared/error';
import type { ClubEventRepo } from './clubEventRepo';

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
    };
}
export type ClubEventService = ReturnType<typeof createClubEventService>;
