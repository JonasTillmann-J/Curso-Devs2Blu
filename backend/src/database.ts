import { Pool } from 'pg';

export const pool = new Pool({
    host: process.env.DATABASE_HOST,
    port: Number (process.env.DATABASE_PORT),
    user: 'devops',
    password: 'devops',
    database: 'aula',
}); 