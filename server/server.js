import http from 'node:http';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('Error: MONGODB_URI is missing in .env');
  process.exit(1);
}

const client = new MongoClient(uri);
await client.connect();
console.log('Connected to MongoDB Atlas!');

const db = client.db('myDatabase');
const collection = db.collection('items');

const server = http.createServer(async (req, res) => {
  // Allow React to talk to this server (CORS)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // 1. GET: Fetch all items from MongoDB
  if (req.url === '/api/items' && req.method === 'GET') {
    const items = await collection.find({}).toArray();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(items));
  }

  // 2. POST: Save a new item to MongoDB
  if (req.url === '/api/items' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk.toString(); });
    req.on('end', async () => {
      const newItem = JSON.parse(body);
      const result = await collection.insertOne(newItem);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ _id: result.insertedId, ...newItem }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
