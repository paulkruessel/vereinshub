import type { PrismaClient } from '../generated/prisma/client';
import type {
    CreateClubEvent,
    Register,
    UpdateClubEvent,
} from './clubEventSchema';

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
        async findRegistration(eventId: number, memberId: number) {
            return prisma.eventRegistration.findUnique({
                where: { eventId_memberId: { eventId, memberId } },
            });
        },
        async setRegistration(
            eventId: number,
            memberId: number,
            data: Register,
        ) {
            await prisma.eventRegistration.upsert({
                where: { eventId_memberId: { eventId, memberId } },
                create: { eventId, memberId, ...data },
                update: data,
            });
        },
    };
}
export type ClubEventRepo = ReturnType<typeof createClubEventRepo>;
