import http from 'node:http';
import fs from 'node:fs/promises';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('Error: MONGODB_URI is missing in environment');
  process.exit(1);
}

let googleClientId = process.env.GOOGLE_CLIENT_ID;
if (!googleClientId) {
  try {
    const credsRaw = await fs.readFile(
      new URL('../credentials/credentials.json', import.meta.url),
      'utf8'
    );
    const creds = JSON.parse(credsRaw);
    googleClientId = creds?.web?.client_id || creds?.installed?.client_id;
  } catch (err) {
    console.error('Error: Could not load GOOGLE_CLIENT_ID or credentials.json:', err.message);
    process.exit(1);
  }
}

if (!googleClientId) {
  console.error('Error: Google client_id is missing');
  process.exit(1);
}

const client = new MongoClient(uri);
await client.connect();
console.log('Connected to MongoDB Atlas!');

const db = client.db('chatAppDB');
const messagesCollection = db.collection('messages');
const usersCollection = db.collection('users');

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body.trim()) {
        return reject(new Error('Empty request body'));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const pathname = new URL(req.url || '/', 'http://localhost').pathname;

  try {
    // GET: Fetch all chat messages
    if (pathname === '/api/messages' && req.method === 'GET') {
      const messages = await messagesCollection.find({}).toArray();
      return sendJson(res, 200, messages);
    }

    // POST: Save a new chat message
    if (pathname === '/api/messages' && req.method === 'POST') {
      const newMsg = await readJsonBody(req);
      const result = await messagesCollection.insertOne(newMsg);
      return sendJson(res, 201, { _id: result.insertedId, ...newMsg });
    }

    // POST: Create a regular user
    if (pathname === '/api/createuser' && req.method === 'POST') {
      const newUser = await readJsonBody(req);
      const result = await usersCollection.insertOne(newUser);
      return sendJson(res, 201, { _id: result.insertedId, ...newUser });
    }

    // POST: Sign in with Google
    if (pathname === '/api/auth/google' && req.method === 'POST') {
      const { access_token } = await readJsonBody(req);
      if (!access_token) {
        return sendJson(res, 400, { error: 'Missing access token' });
      }

      // 1. Verify token belongs to your GCP app
      const tokenInfoUrl = new URL('https://www.googleapis.com/oauth2/v3/tokeninfo');
      tokenInfoUrl.searchParams.set('access_token', access_token);

      const tokenInfoRes = await fetch(tokenInfoUrl);
      const tokenInfo = await tokenInfoRes.json();

      if (!tokenInfoRes.ok || tokenInfo.aud !== googleClientId) {
        return sendJson(res, 401, { error: 'Invalid or unauthorized Google token' });
      }

      // 2. Fetch the user's profile from Google
      const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${access_token}` },
      });

      if (!profileRes.ok) {
        return sendJson(res, 401, { error: 'Failed to fetch Google user profile' });
      }

      const googleUser = await profileRes.json();
      if (!googleUser.email) {
        return sendJson(res, 400, { error: 'Google account email not available' });
      }

      // 3. Check if user already exists in MongoDB
      let user = await usersCollection.findOne({ email: googleUser.email });


      if (user && !user.googleId && googleUser.sub) {
  await usersCollection.updateOne(
    { _id: user._id },
    {
      $set: {
        googleId: googleUser.sub,
        avatar: user.avatar || googleUser.picture,
      },
    }
  );
  user.googleId = googleUser.sub;
  user.avatar = user.avatar || googleUser.picture;
}

      // 4. If new user, insert into MongoDB
      if (!user) {
        const newUserDoc = {
          name: googleUser.name,
          email: googleUser.email,
          avatar: googleUser.picture,
          googleId: googleUser.sub,
          authProvider: 'google',
          createdAt: new Date(),
        };
        const result = await usersCollection.insertOne(newUserDoc);
        user = { _id: result.insertedId, ...newUserDoc };
      }

      // 5. Return the MongoDB user object to React
      return sendJson(res, 200, { user });
    }

    return sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    if (err.message === 'Empty request body' || err.message === 'Invalid JSON body') {
      return sendJson(res, 400, { error: err.message });
    }
    console.error('Server Error:', err);
    return sendJson(res, 500, { error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));

async function shutdown() {
  server.close();
  await client.close();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);