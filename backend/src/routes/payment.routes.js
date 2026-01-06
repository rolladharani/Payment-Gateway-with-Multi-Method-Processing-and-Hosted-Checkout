const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const {
  createPayment,
  getPayment,
} = require("../controllers/payment.controller");

router.post("/payments", authMiddleware, createPayment);
router.get("/payments/:payment_id", authMiddleware, getPayment);

module.exports = router;
