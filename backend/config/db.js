// import {neon} from '@neondatabase/serverless';
// import dotenv from 'dotenv';


// dotenv.config(); // Load environment variables from .env file

// const {PGHOST, PGUSER, PGPASSWORD, PGDATABASE} = process.env;//this line destructures the environment variables for the database connection


// //create a connection to the Neon database using environment variables
// export const sql=neon(
//     `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`
// );

// //this sql function we export can be used to run SQL queries against the Neon database.\

// backend/config/db.js
import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from backend/.env
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { PGHOST, PGUSER, PGPASSWORD, PGDATABASE } = process.env;

// Debug: log once to verify
console.log('🔍 Loaded ENV:', { PGHOST, PGUSER, PGDATABASE });

if (!PGHOST || !PGUSER || !PGPASSWORD || !PGDATABASE) {
  throw new Error("❌ Missing required DB env variables.");
}

export const sql = neon(
  `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`
);
