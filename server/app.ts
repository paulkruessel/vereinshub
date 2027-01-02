import express from 'express';
import { prisma } from './db';
import { createClubEventRepo } from './events/clubEventRepo';
import { createClubEventService } from './events/clubEventService';
import { createClubEventRouter } from './events/clubEventRouter';
import { errorHandler } from './shared/errorHandler';
import { createAuthRepo } from './auth/authRepo';
import { createAuthService } from './auth/authService';
import { createAuthRouter } from './auth/authRouter';
import { jwtSecret } from './config';
import cookieParser from 'cookie-parser';
import { createRequireAuth } from './auth/requireAuth';

export const app = express();

// Parse body into json
app.use(express.json());
app.use(cookieParser());

const authRepo = createAuthRepo(prisma);
const authService = createAuthService(authRepo, jwtSecret);
const authRouter = createAuthRouter(authService);
app.use('/api/v1/auth', authRouter);

const requireAuth = createRequireAuth(authRepo, jwtSecret);

app.get('/api/v1/status', (req, res) => {
    res.json({ status: 'ok' });
});

const clubEventRepo = createClubEventRepo(prisma);
const clubEventService = createClubEventService(clubEventRepo);
const clubEventRouter = createClubEventRouter(clubEventService);
app.use('/api/v1/events', requireAuth, clubEventRouter);

// Error Handling at the bottom
app.use(errorHandler);
