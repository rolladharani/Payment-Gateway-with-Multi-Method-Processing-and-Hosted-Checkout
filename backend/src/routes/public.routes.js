const express = require("express");
const router = express.Router();
const { Order } = require("../models");

// ✅ PUBLIC ORDER FETCH (for checkout page)
router.get("/orders/:order_id/public", async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.order_id);

    if (!order) {
      return res.status(404).json({
        error: {
          code: "NOT_FOUND_ERROR",
          description: "Order not found",
        },
      });
    }

    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      status: order.status,
    });
  } catch (err) {
    console.error("PUBLIC ORDER ERROR:", err);
    res.status(500).json({
      error: {
        code: "INTERNAL_ERROR",
        description: "Internal server error",
      },
    });
  }
});

module.exports = router;
