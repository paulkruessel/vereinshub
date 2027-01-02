import { Router } from 'express';
import type { ClubEventService } from './clubEventService';
import { parseId } from '../shared/parseId';
import { validate } from '../shared/validate';
import {
    createClubEventSchema,
    registrationSchema,
    updateClubEventSchema,
} from './clubEventSchema';

export function createClubEventRouter(service: ClubEventService) {
    const router = Router();

    // GET All events
    router.get('/', async (req, res) => {
        res.json(await service.list());
    });

    // GET Event by Id
    router.get('/:id', async (req, res) => {
        res.json(await service.find(parseId(req.params.id)));
    });

    // POST Create new Event
    router.post('/', async (req, res) => {
        const eventToCreate = validate(createClubEventSchema, req.body);
        res.status(201).json(
            await service.create(eventToCreate, req.member.id),
        );
    });

    // DELETE an event
    router.delete('/:id', async (req, res) => {
        await service.remove(parseId(req.params.id));
        res.status(204).end();
    });

    // PATCH Update an event
    router.patch('/:id', async (req, res) => {
        const updateData = validate(updateClubEventSchema, req.body);
        res.status(200).json(
            await service.update(parseId(req.params.id), updateData),
        );
    });

    // PUT Register to an Event
    router.put('/:id/registrations/me', async (req, res) => {
        const eventId = parseId(req.params.id);
        const memberId = req.member.id;
        const registrationData = validate(registrationSchema, req.body);
        const { clubEvent, created } = await service.register(
            eventId,
            memberId,
            registrationData,
        );
        res.status(created ? 201 : 200).json(clubEvent);
    });

    return router;
}
