import { Router } from 'express';
import type { ClubEventService } from './clubEventService';
import { parseId } from '../shared/parseId';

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

    return router;
}
