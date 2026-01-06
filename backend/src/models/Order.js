const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.STRING(64),
      primaryKey: true,
      allowNull: false,
      // format: order_ + 16 alphanumeric characters
    },
    merchant_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      // minimum 100 (validation will be done in API)
    },
    currency: {
      type: DataTypes.STRING(3),
      defaultValue: "INR",
    },
    receipt: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    notes: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(20),
      defaultValue: "created",
    },
  },
  {
    tableName: "orders",
    timestamps: true,   // creates created_at & updated_at
    underscored: true,  // snake_case column names
  }
);

module.exports = Order;
