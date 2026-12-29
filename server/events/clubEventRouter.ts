import { Router } from 'express';
import type { ClubEventService } from './clubEventService';
import { parseId } from '../shared/parseId';
import { validate } from '../shared/validate';
import { createClubEventSchema } from './clubEventSchema';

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
        res.status(201).json(await service.create(eventToCreate, 3));
    });

    // DELETE an event
    router.delete('/:id', async (req, res) => {
        await service.remove(parseId(req.params.id));
        res.status(204).end();
    });

    return router;
}
