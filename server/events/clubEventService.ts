import type { ClubEventRepo } from "./clubEventRepo";

export function createClubEventService(repo: ClubEventRepo) {
    return { list: () => repo.findAll() }
}
export type ClubEventService = ReturnType<typeof createClubEventService>