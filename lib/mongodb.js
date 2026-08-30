import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'lms';

let clientPromise;

function getClientPromise() {
  if (!uri) {
    throw new Error(
      'Missing MONGODB_URI. Copy .env.local.example to .env.local and fill in your Atlas connection string.'
    );
  }

  if (process.env.NODE_ENV === 'development') {
    // Reuse the connection across hot-reloads in dev so we don't open a new
    // pool on every file change.
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri, {});
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  if (!clientPromise) {
    const client = new MongoClient(uri, {});
    clientPromise = client.connect();
  }
  return clientPromise;
}

export async function getDb() {
  const client = await getClientPromise();
  return client.db(dbName);
}
