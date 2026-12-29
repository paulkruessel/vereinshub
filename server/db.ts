import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from './generated/prisma/client';
import 'dotenv/config'

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL fehlt, siehe .env.example');

export const prisma = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url })})