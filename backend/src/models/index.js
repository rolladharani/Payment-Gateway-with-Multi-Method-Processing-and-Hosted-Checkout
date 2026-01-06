const sequelize = require("../config/database");

const Merchant = require("./Merchant");
const Order = require("./Order");
const Payment = require("./Payment");

// Merchant → Orders
Merchant.hasMany(Order, {
  foreignKey: "merchant_id",
});
Order.belongsTo(Merchant, {
  foreignKey: "merchant_id",
});

// Merchant → Payments
Merchant.hasMany(Payment, {
  foreignKey: "merchant_id",
});
Payment.belongsTo(Merchant, {
  foreignKey: "merchant_id",
});

// Order → Payments
Order.hasMany(Payment, {
  foreignKey: "order_id",
});
Payment.belongsTo(Order, {
  foreignKey: "order_id",
});

module.exports = {
  sequelize,
  Merchant,
  Order,
  Payment,
};
