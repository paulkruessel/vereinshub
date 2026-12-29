import express from 'express';
import { prisma } from './db';
import { createClubEventRepo } from './events/clubEventRepo';
import { createClubEventService } from './events/clubEventService';
import { createClubEventRouter } from './events/clubEventRouter';
import { errorHandler } from './shared/errorHandler';

export const app = express();

// Parse body into json
app.use(express.json());

app.get('/api/v1/status', (req, res) => {
    res.json({ status: 'ok' });
});

const clubEventRepo = createClubEventRepo(prisma);
const clubEventService = createClubEventService(clubEventRepo);
const clubEventRouter = createClubEventRouter(clubEventService);
app.use('/api/v1/events', clubEventRouter);

// Error Handling at the bottom
app.use(errorHandler);
