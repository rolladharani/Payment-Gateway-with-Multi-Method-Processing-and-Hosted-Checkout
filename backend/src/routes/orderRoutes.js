const express = require("express");
const { createOrder, getOrder } = require("../controllers/orderController");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

// CREATE ORDER
router.post("/", authMiddleware, createOrder);

// GET ORDER
router.get("/:order_id", authMiddleware, getOrder);

module.exports = router;
