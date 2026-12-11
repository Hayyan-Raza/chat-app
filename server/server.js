import http from 'node:http';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('Error: MONGODB_URI is missing in .env');
  process.exit(1); //exit the process with an error code
}

const client = new MongoClient(uri); //creating an instance of MongoClient to connect to the MongoDB database
await client.connect(); 
console.log('Connected to MongoDB Atlas!');

const db = client.db('chatAppDB');
const messagesCollection = db.collection('messages');
const usersCollection = db.collection('users');

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // GET: Fetch all chat messages
  if (req.url === '/api/messages' && req.method === 'GET') {
    const messages = await messagesCollection.find({}).toArray();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(messages));
  }

  // POST: Save a new chat message
  if (req.url === '/api/messages' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk.toString(); });
    req.on('end', async () => {
      const newMsg = JSON.parse(body);
      const result = await messagesCollection.insertOne(newMsg);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ _id: result.insertedId, ...newMsg }));
    });
    return;
  }


  //create a user 

  if (req.url === '/api/createuser' && req.method === 'POST') {
    let body = '';
    
    req.on('data', (chunk) => { body += chunk.toString(); });
    req.on('end', async () => {
      const newUser = JSON.parse(body);
      const result = await usersCollection.insertOne(newUser);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ _id: result.insertedId, ...newUser }));
    });
  
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
