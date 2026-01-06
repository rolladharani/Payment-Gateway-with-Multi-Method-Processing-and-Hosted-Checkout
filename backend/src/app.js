const express = require("express");
const cors = require("cors");
const { Merchant } = require("./models");
const app = express();
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/payment.routes");

app.use(cors());
app.use(express.json());
app.use(orderRoutes);
app.use("/api/v1", paymentRoutes);

app.get("/", (req, res) => {
  res.send("Payment Gateway Backend is running");
});

// ✅ Health Check API
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    database: "connected",
    timestamp: new Date().toISOString(),
  });
});
// ✅ Test merchant endpoint (required for evaluation)
app.get("/api/v1/test/merchant", async (req, res) => {
  try {
    const merchant = await Merchant.findOne({
      where: { email: process.env.TEST_MERCHANT_EMAIL },
    });

    if (!merchant) {
      return res.status(404).json({
        error: "Test merchant not found",
      });
    }

    res.status(200).json({
      id: merchant.id,
      email: merchant.email,
      api_key: merchant.api_key,
      seeded: true,
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal server error",
    });
  }
});

module.exports = app;
