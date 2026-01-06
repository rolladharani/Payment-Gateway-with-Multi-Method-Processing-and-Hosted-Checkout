const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const { createOrder, getOrder } = require("../controllers/orderController");

router.post("/api/v1/orders", authMiddleware, createOrder);
router.get("/api/v1/orders/:order_id", authMiddleware, getOrder);

module.exports = router;
