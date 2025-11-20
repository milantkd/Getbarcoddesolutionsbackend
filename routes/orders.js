// routes/orders.js (ESM) - NO Product validation
import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const body = req.body;

    // Basic validation
    if (!body?.customer || !Array.isArray(body.items) || body.items.length === 0) {
      return res.status(400).json({ message: 'Invalid order payload: missing customer or items' });
    }

    // Recalculate totals for safety
    const subtotal = body.items.reduce(
      (acc, x) => acc + (x.total || x.price * x.quantity),
      0
    );

    const gstPercent = 18;
    const gstAmount = +(subtotal * (gstPercent / 100)).toFixed(2);
    const deliveryCharge = body.deliveryCharge || 0;
    const grandTotal = +(subtotal + gstAmount + deliveryCharge).toFixed(2);

    // Create order
    const order = new Order({
      customer: body.customer,
      paymentMethod: body.paymentMethod || 'unknown',
      items: body.items,
      subtotal,
      gstPercent,
      gstAmount,
      deliveryCharge,
      grandTotal,
      currency: body.currency || '₹',
      status: 'pending',
      createdAt: new Date(),
    });

    const saved = await order.save();

    return res.status(201).json({ orderId: saved._id, message: 'Order saved successfully' });

  } catch (err) {
    console.error('POST /api/orders error', err);
    return res.status(500).json({
      message: 'Server error while placing order',
      detail: err.message,
    });
  }
});

export default router;
