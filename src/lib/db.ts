import { MongoClient } from "mongodb";

/** Used by Better Auth only. Everything else goes through the Express API. */

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";

// Kept on globalThis so hot reloading doesn't open more connections.
const store = globalThis as typeof globalThis & { mongoClient?: MongoClient };

export const mongoClient = (store.mongoClient ??= new MongoClient(uri, {
  serverSelectionTimeoutMS: 8_000,
}));

// Named here, because a connection string without a database name would
// silently use MongoDB's shared "test" database.
export const db = mongoClient.db("pixelmart");
