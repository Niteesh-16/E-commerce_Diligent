import { sql } from '../config/db.js';

const ensureCart = async (userId) => {
  const existing = await sql`SELECT id FROM carts WHERE user_id = ${userId}`;
  if (existing.length) return existing[0].id;
  const created = await sql`INSERT INTO carts (user_id) VALUES (${userId}) RETURNING id`;
  return created[0].id;
};

export const getCart = async (req, res) => {
  try {
    const cartId = await ensureCart(req.user.id);
    const items = await sql`
      SELECT ci.product_id, ci.qty, p.name, p.price, p.image
      FROM cart_items ci
      JOIN products p ON p.id = ci.product_id
      WHERE ci.cart_id = ${cartId}
      ORDER BY ci.id DESC
    `;
    const count = items.reduce((acc, it) => acc + Number(it.qty), 0);
    return res.json({ items, count });
  } catch (e) {
    console.error('getCart error', e);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const addToCart = async (req, res) => {
  const { productId, qty = 1 } = req.body;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  try {
    const cartId = await ensureCart(req.user.id);
    await sql`
      INSERT INTO cart_items (cart_id, product_id, qty)
      VALUES (${cartId}, ${productId}, ${qty})
      ON CONFLICT (cart_id, product_id) DO UPDATE
      SET qty = cart_items.qty + EXCLUDED.qty
    `;
    const io = req.app.get('io');
    io.to(`user:${req.user.id}`).emit('cart:updated');
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('addToCart error', e);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  try {
    const cartId = await ensureCart(req.user.id);
    await sql`DELETE FROM cart_items WHERE cart_id = ${cartId} AND product_id = ${productId}`;
    const io = req.app.get('io');
    io.to(`user:${req.user.id}`).emit('cart:updated');
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('removeFromCart error', e);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
