import { ObjectId } from 'mongodb';
import { getDb } from './_db.js';
import { extractToken, parseBody, verifyToken } from './_auth.js';

const COLLECTION = 'contacts';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    const db = await getDb();
    const collection = db.collection(COLLECTION);

    if (req.method === 'POST') {
      const body = parseBody(req);
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const message = typeof body.message === 'string' ? body.message.trim() : '';

      if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      if (name.length > 200 || email.length > 320 || message.length > 5000) {
        return res.status(400).json({ error: 'Input exceeds maximum length' });
      }

      const doc = {
        name,
        email,
        message,
        date: new Date().toISOString(),
      };

      const result = await collection.insertOne(doc);
      return res.status(201).json({
        message: 'Contact saved successfully',
        contact: {
          id: result.insertedId.toString(),
          ...doc,
        },
      });
    }

    // Reading and deleting contact submissions require admin authentication
    const session = verifyToken(extractToken(req));
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (req.method === 'GET') {
      const docs = await collection.find({}).sort({ date: -1 }).toArray();
      const contacts = docs.map((doc) => ({
        id: doc._id ? doc._id.toString() : String(doc.id),
        name: doc.name,
        email: doc.email,
        message: doc.message,
        date: doc.date,
      }));
      return res.status(200).json(contacts);
    }

    if (req.method === 'DELETE') {
      const id =
        typeof req.query?.id === 'string'
          ? req.query.id
          : String(parseBody(req).id || '');

      if (!id) {
        return res.status(400).json({ error: 'Contact ID is required' });
      }

      const filter = ObjectId.isValid(id)
        ? { _id: new ObjectId(id) }
        : { id: Number.isNaN(Number(id)) ? id : Number(id) };

      const result = await collection.deleteOne(filter);
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'Message not found' });
      }

      return res.status(200).json({ message: 'Deleted successfully' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
