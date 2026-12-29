import type { PrismaClient } from '../generated/prisma/client';
import type { CreateClubEvent } from './clubEventSchema';

function toClubEventDto<
    T extends { registeredMembers: { memberId: number }[] },
>({ registeredMembers, ...clubEvent }: T) {
    return {
        ...clubEvent,
        attendeeIds: registeredMembers.map((m) => m.memberId),
    };
}

export function createClubEventRepo(prisma: PrismaClient) {
    return {
        async findAll() {
            const clubEvents = await prisma.clubEvent.findMany({
                orderBy: { startDate: 'asc' },
                include: {
                    registeredMembers: { where: { hasAccepted: true } },
                },
            });
            return clubEvents.map(toClubEventDto);
        },
        async findById(id: number) {
            const clubEvent = await prisma.clubEvent.findUnique({
                where: { id },
                include: {
                    registeredMembers: { where: { hasAccepted: true } },
                },
            });
            return clubEvent && toClubEventDto(clubEvent);
        },
        async create(data: CreateClubEvent, organizerId: number) {
            const newEvent = await prisma.clubEvent.create({
                data: {
                    ...data,
                    organizerId,
                    registeredMembers: {
                        create: { memberId: organizerId, hasAccepted: true },
                    },
                },
                include: {
                    registeredMembers: { where: { hasAccepted: true } },
                },
            });
            return toClubEventDto(newEvent);
        },
        async delete(id: number) {
            return await prisma.clubEvent.delete({ where: { id } });
        },
    };
}
export type ClubEventRepo = ReturnType<typeof createClubEventRepo>;
