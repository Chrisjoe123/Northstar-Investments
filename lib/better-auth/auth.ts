import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { connectToDatabase } from "@/database/postgres";
import {nextCookies} from "better-auth/next-js"

let authInstance: ReturnType<typeof betterAuth> | null= null

export const getAuth = async () => {
    if(authInstance) return authInstance;

    // connectToDatabase() returns the pg.Pool directly
    const pool = await connectToDatabase();

    const db = pool.connection.db;

    if(!db) throw new Error('Postgree Connection not found')

    authInstance = betterAuth({
        database = mongodbAdapter(db as any),

        secret: process.env.BETTER_AUTH_API_KEY,
        baseURL: process.env.BETTER_AUTH_URL,
        emailAndPassword:{
            enabled:true,
            disableSignUp:false,
            requireEmailVerification:true,
            minPasswordLength: 8,
            maxPasswordLength: 128,
            autoSignIn: true
        },
        plugins:[nextCookies()],

        
    });


    return authInstance;
}

export const auth = await getAuth();


