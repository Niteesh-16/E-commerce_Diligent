import { sql } from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const signToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export const register = async (req, res) => {
  let { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  email = String(email).trim().toLowerCase();
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/i;
  if (!emailRegex.test(email)) return res.status(400).json({ message: 'Invalid email format' });
  if (String(password).length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
  try {
    const existing = await sql`SELECT id FROM users WHERE LOWER(email) = ${email}`;
    if (existing.length) return res.status(409).json({ message: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const rows = await sql`
      INSERT INTO users (email, password_hash)
      VALUES (${email}, ${hash})
      RETURNING id, email, created_at
    `;
    const user = rows[0];

    // create empty cart for new user
    await sql`INSERT INTO carts (user_id) VALUES (${user.id})`;

    const token = signToken(user);
    return res.status(201).json({ user, token });
  } catch (e) {
    console.error('register error', e);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const login = async (req, res) => {
  let { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  email = String(email).trim().toLowerCase();
  try {
    const rows = await sql`SELECT id, email, password_hash FROM users WHERE LOWER(email) = ${email}`;
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signToken(user);
    return res.json({ user: { id: user.id, email: user.email }, token });
  } catch (e) {
    console.error('login error', e);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const me = async (req, res) => {
  try {
    const rows = await sql`SELECT id, email, created_at FROM users WHERE id = ${req.user.id}`;
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    return res.json({ user: rows[0] });
  } catch (e) {
    console.error('me error', e);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
