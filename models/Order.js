const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  items: [Object],
  totalPrice: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ["pending", "shipped", "delivered", "cancelled"], 
    default: "pending" 
  },
  shippingAddress: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
