import { Router } from "express";
import type { ClubEventService } from "./clubEventService";

export function createClubEventRouter(service: ClubEventService) {
    const router = Router();
    router.get('/', async (req, res) => {
        res.json(await service.list())
    })

    return router
}