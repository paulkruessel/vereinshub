import bcrypt from 'bcryptjs'
import { prisma } from '../server/db'
import { clubEvents } from '../src/data/clubEvents'
import { members } from '../src/data/members'
import { groupLabels } from '../src/types'

const DEMO_PASSWORD = 'vereinshub-demo'

await prisma.invitation.deleteMany()
await prisma.clubEvent.deleteMany()
await prisma.member.deleteMany()
await prisma.group.deleteMany()

const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10)

for (const title of Object.values(groupLabels)) {
    await prisma.group.create({ data: { title } })
}

for (const { groups, ...member } of members) {
    await prisma.member.create({
        data: {
            ...member,
            email: member.email.toLowerCase(),
            passwordHash,
            groups: { connect: groups.map(id => ({ title: groupLabels[id] })) },
        },
    })
}

for (const { attendeeIds, ...event } of clubEvents) {
    await prisma.clubEvent.create({
        data: {
            ...event,
            registeredMembers: {
                create: attendeeIds.map(memberId => ({ memberId, hasAccepted: true })),
            },
        },
    })
}

console.log(`${await prisma.group.count()} Gruppen, ${await prisma.member.count()} Members, ${await prisma.clubEvent.count()} Events, ${await prisma.eventRegistration.count()} Zusagen`)

await prisma.$disconnect()
