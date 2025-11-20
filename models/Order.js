// models/Order.js
import mongoose from 'mongoose';

const { Schema } = mongoose;

const OrderItemSchema = new Schema({
  productId: { type: String, required: true },
  name: String,
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  total: { type: Number, required: true },
}, { _id: false });

const OrderSchema = new Schema({
  customer: {
    firstName: String,
    lastName: String,
    email: String,
    street: String,
    city: String,
    zip: String,
    company: String,
    phone: String,
  },
  paymentMethod: String,
  items: [OrderItemSchema],
  subtotal: Number,
  gstPercent: Number,
  gstAmount: Number,
  deliveryCharge: Number,
  grandTotal: Number,
  currency: String,
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

// Export default so `import Order from './models/Order.js'` works
export default mongoose.models?.Order || mongoose.model('Order', OrderSchema);
