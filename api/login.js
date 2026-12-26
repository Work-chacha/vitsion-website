import { parseBody, signToken } from './_auth.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { username, password } = parseBody(req);
    const validUser = process.env.ADMIN_USERNAME || 'vitsion_2025';
    const validPass = process.env.ADMIN_PASSWORD || 'pepperspray';

    if (username === validUser && password === validPass) {
      const token = signToken(username);
      return res.status(200).json({ success: true, message: 'Authenticated', token });
    }

    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Authentication error' });
  }
}
