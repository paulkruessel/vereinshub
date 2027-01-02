import 'dotenv/config';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL fehlt, siehe .env.example');

const jwtSecretCheck = process.env.JWT_SECRET;
if (!jwtSecretCheck) throw new Error('JWT_SECRET fehlt, siehe .env.example');

export const jwtSecret = jwtSecretCheck;
export const databaseUrl = url;
export const isProduction = process.env.NODE_ENV === 'production';
