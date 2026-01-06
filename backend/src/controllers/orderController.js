const { Order } = require("../models");

// helper to generate order id
function generateOrderId() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "order_";
  for (let i = 0; i < 16; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

async function createOrder(req, res) {
  try {
    const { amount, currency, receipt, notes } = req.body;

    // validation
    if (!amount || !Number.isInteger(amount) || amount < 100) {
      return res.status(400).json({
        error: {
          code: "BAD_REQUEST_ERROR",
          description: "amount must be at least 100",
        },
      });
    }

    const order = await Order.create({
      id: generateOrderId(),
      merchant_id: req.merchant.id,
      amount,
      currency: currency || "INR",
      receipt: receipt || null,
      notes: notes || null,
      status: "created",
    });

    return res.status(201).json({
      id: order.id,
      merchant_id: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: order.notes,
      status: order.status,
      created_at: order.created_at,
    });
  } catch (error) {
    return res.status(500).json({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        description: "Unable to create order",
      },
    });
  }
}
async function getOrder(req, res) {
  try {
    const { order_id } = req.params;

    const order = await Order.findOne({
      where: {
        id: order_id,
        merchant_id: req.merchant.id,
      },
    });

    if (!order) {
      return res.status(404).json({
        error: {
          code: "NOT_FOUND_ERROR",
          description: "Order not found",
        },
      });
    }

    return res.status(200).json({
      id: order.id,
      merchant_id: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      notes: order.notes || {},
      status: order.status,
      created_at: order.created_at,
      updated_at: order.updated_at,
    });
  } catch (error) {
    return res.status(500).json({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        description: "Unable to fetch order",
      },
    });
  }
}

module.exports = {
  createOrder,
  getOrder,
};
