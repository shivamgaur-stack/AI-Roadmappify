const DatabaseAsync = require('nedb-promises');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');

// If MONGODB_URI is set (production), data is stored in MongoDB.
// Otherwise NeDB files in BACKEND/ are used (local development).
// Hosts like Render wipe local files on every restart, so set MONGODB_URI there.
const { MONGODB_URI } = process.env;

// Exposes the few NeDB methods the controllers use on top of a MongoDB collection.
// IDs are plain strings, as in NeDB, so the rest of the app works with either.
function wrapMongoCollection(collection) {
  return {
    findOne: (query) => collection.findOne(query),
    find: (query) => ({
      sort: (order) => collection.find(query).sort(order).toArray(),
    }),
    insertOne: async (doc) => {
      const newDoc = { _id: new ObjectId().toHexString(), ...doc };
      await collection.insertOne(newDoc);
      return newDoc;
    },
    remove: async (query) => (await collection.deleteOne(query)).deletedCount,
  };
}

async function connectMongo() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'ai-roadmappify');
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('roadmaps').createIndex({ userId: 1, created_at: -1 });
    console.log('Connected to MongoDB');
    return {
      users: wrapMongoCollection(db.collection('users')),
      roadmaps: wrapMongoCollection(db.collection('roadmaps')),
    };
  } catch (err) {
    await client.close();
    throw err;
  }
}

function openNedb() {
  const open = (file) =>
    DatabaseAsync.create({ filename: path.join(__dirname, '..', file), autoload: true });
  const users = open('users.db');
  const roadmaps = open('roadmaps.db');

  users.ensureIndex({ fieldName: 'email', unique: true }).catch((err) => {
    if (!err.message.includes('unique')) {
      console.error('Error creating index:', err);
    }
  });
  return { users, roadmaps };
}

let storePromise;

function getStore() {
  if (!storePromise) {
    storePromise = MONGODB_URI ? connectMongo() : Promise.resolve(openNedb());
    // Allow the next request to retry after a failed connection
    storePromise.catch(() => { storePromise = undefined; });
  }
  return storePromise;
}

if (!MONGODB_URI && process.env.NODE_ENV === 'production') {
  console.warn('MONGODB_URI is not set: accounts and roadmaps will be lost when the server restarts.');
}

// Connect at startup so problems show up in the logs immediately
getStore().catch((err) => console.error('Database connection failed:', err.message));

async function getUsersCollection() {
  return (await getStore()).users;
}

async function getRoadmapsCollection() {
  return (await getStore()).roadmaps;
}

module.exports = { getUsersCollection, getRoadmapsCollection };
