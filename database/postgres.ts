import { Pool } from "pg";

const POSTGRESQL_URL = process.env.POSTGRESQL_URL;

declare global {
    var pgCache: {
        pool: Pool | null;
        promise: Promise<Pool> | null;
    }
}

let cached = global.pgCache;

if (!cached) {
    cached = global.pgCache = { pool: null, promise: null };
}

export const connectToDatabase = async () => {
    if (!POSTGRESQL_URL) throw new Error('POSTGRESQL_URL must be set within .env');

    if (cached.pool) return cached.pool;

    if (!cached.promise) {
        const pool = new Pool({
            connectionString: POSTGRESQL_URL,
        });

        cached.promise = pool.connect().then(client => {
            client.release();
            return pool;
        });
    }

    try {
        cached.pool = await cached.promise;
    }
    catch (err) {
        cached.promise = null;
        throw err;
    }

    console.log(`Connected to PostgreSQL database in ${process.env.NODE_ENV} environment`);
    return cached.pool;
}