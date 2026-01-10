const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");

const {
  createPayment,
  getPayment,
  listPayments,
} = require("../controllers/payment.controller");

// ✅ PUBLIC: checkout page
router.post("/public", createPayment);

// ✅ PRIVATE: merchant APIs
router.get("/", authMiddleware, listPayments);
router.get("/:payment_id", authMiddleware, getPayment);

module.exports = router;
