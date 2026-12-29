import type { PrismaClient } from "../generated/prisma/client";

export function createClubEventRepo(prisma: PrismaClient) {
    return {
        async findAll() {
            const clubEvents = await prisma.clubEvent.findMany({
                orderBy: { title: 'asc' },
                include: { registeredMembers: { where: { hasAccepted: true } } }
            })
            return clubEvents.map(({ registeredMembers, ...clubEvents }) => ({
                ...clubEvents,
                attendeeIds: registeredMembers.map(m => m.memberId)
            }))
        }
    }
}
export type ClubEventRepo = ReturnType<typeof createClubEventRepo>