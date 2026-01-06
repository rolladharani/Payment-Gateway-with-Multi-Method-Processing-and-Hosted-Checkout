const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Payment = sequelize.define(
  "Payment",
  {
    id: {
      type: DataTypes.STRING(64),
      primaryKey: true,
      allowNull: false,
      // format: pay_ + 16 alphanumeric characters
    },
    order_id: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    merchant_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    currency: {
      type: DataTypes.STRING(3),
      defaultValue: "INR",
    },
    method: {
      type: DataTypes.STRING(20),
      allowNull: false,
      // values: "upi" or "card"
    },
    status: {
      type: DataTypes.STRING(20),
      defaultValue: "processing",
      // payment must start with processing
    },
    vpa: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    card_network: {
      type: DataTypes.STRING(20),
      allowNull: true,
      // visa, mastercard, amex, rupay, unknown
    },
    card_last4: {
      type: DataTypes.STRING(4),
      allowNull: true,
    },
    error_code: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    error_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "payments",
    timestamps: true,   // creates created_at & updated_at
    underscored: true,  // snake_case column names
  }
);

module.exports = Payment;
