require("dotenv").config();

const app = require("./app");

// ✅ Import sequelize and models WITH relationships
const { sequelize, Merchant } = require("./models");

const PORT = process.env.PORT || 8000;

// ✅ Seed test merchant (as per documentation)
async function seedTestMerchant() {
  const existingMerchant = await Merchant.findOne({
    where: { email: process.env.TEST_MERCHANT_EMAIL },
  });

  if (!existingMerchant) {
    await Merchant.create({
      id: "550e8400-e29b-41d4-a716-446655440000",
      name: "Test Merchant",
      email: process.env.TEST_MERCHANT_EMAIL,
      api_key: process.env.TEST_API_KEY,
      api_secret: process.env.TEST_API_SECRET,
      is_active: true,
    });

    console.log("Test merchant seeded");
  } else {
    console.log("Test merchant already exists");
  }
}

async function startServer() {
  try {
    // ✅ Connect to DB
    await sequelize.authenticate();
    console.log("Database connected");

    // ✅ Create tables + foreign keys
    await sequelize.sync();
    console.log("Database synced");

    // ✅ Seed test merchant
    await seedTestMerchant();

    // ✅ Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup error:", error.message);
  }
}

startServer();
