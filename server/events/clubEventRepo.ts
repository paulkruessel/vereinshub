import type { PrismaClient } from '../generated/prisma/client';
import type { CreateClubEvent, UpdateClubEvent } from './clubEventSchema';

function toClubEventDto<
    T extends { registeredMembers: { memberId: number }[] },
>({ registeredMembers, ...clubEvent }: T) {
    return {
        ...clubEvent,
        attendeeIds: registeredMembers.map((m) => m.memberId),
    };
}

export function createClubEventRepo(prisma: PrismaClient) {
    const includeAttendees = {
        registeredMembers: { where: { hasAccepted: true } },
    };

    return {
        async findAll() {
            const clubEvents = await prisma.clubEvent.findMany({
                orderBy: { startDate: 'asc' },
                include: includeAttendees,
            });
            return clubEvents.map(toClubEventDto);
        },
        async findById(id: number) {
            const clubEvent = await prisma.clubEvent.findUnique({
                where: { id },
                include: includeAttendees,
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
                include: includeAttendees,
            });
            return toClubEventDto(newEvent);
        },
        async delete(id: number) {
            return await prisma.clubEvent.delete({ where: { id } });
        },
        async update(id: number, data: UpdateClubEvent) {
            const updatedEvent = await prisma.clubEvent.update({
                data,
                where: { id },
                include: includeAttendees,
            });
            return toClubEventDto(updatedEvent);
        },
    };
}
export type ClubEventRepo = ReturnType<typeof createClubEventRepo>;
