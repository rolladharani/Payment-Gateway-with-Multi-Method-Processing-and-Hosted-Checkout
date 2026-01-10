// const { Payment, Order } = require("../models");
// const {
//   isValidVPA,
//   isValidCardNumber,
//   detectCardNetwork,
//   isValidExpiry,
// } = require("../services/validation.service");

// // Helper: generate payment id
// function generatePaymentId() {
//   const chars =
//     "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//   let id = "pay_";
//   for (let i = 0; i < 16; i++) {
//     id += chars.charAt(Math.floor(Math.random() * chars.length));
//   }
//   return id;
// }

// // CREATE PAYMENT
// exports.createPayment = async (req, res) => {
//   try {
//     const merchant = req.merchant;
//     const { order_id, method } = req.body;

//     // 1️⃣ Validate order
//     const order = await Order.findOne({
//       where: { id: order_id, merchant_id: merchant.id },
//     });

//     if (!order) {
//       return res.status(404).json({
//         error: {
//           code: "NOT_FOUND_ERROR",
//           description: "Order not found",
//         },
//       });
//     }

//     // 2️⃣ Validate payment method
//     if (!method || !["upi", "card"].includes(method)) {
//       return res.status(400).json({
//         error: {
//           code: "BAD_REQUEST_ERROR",
//           description: "Invalid payment method",
//         },
//       });
//     }

//     let paymentData = {
//       id: generatePaymentId(),
//       order_id: order.id,
//       merchant_id: merchant.id,
//       amount: order.amount,
//       currency: order.currency,
//       method,
//       status: "processing",
//     };

//     // 3️⃣ UPI validation
//     if (method === "upi") {
//       const { vpa } = req.body;

//       if (!vpa || !isValidVPA(vpa)) {
//         return res.status(400).json({
//           error: {
//             code: "INVALID_VPA",
//             description: "Invalid VPA format",
//           },
//         });
//       }

//       paymentData.vpa = vpa;
//     }

//     // 4️⃣ Card validation
//     if (method === "card") {
//       const { card } = req.body;
//       if (!card) {
//         return res.status(400).json({
//           error: {
//             code: "INVALID_CARD",
//             description: "Card details missing",
//           },
//         });
//       }

//       const {
//         number,
//         expiry_month,
//         expiry_year,
//         cvv,
//         holder_name,
//       } = card;

//       if (
//         !number ||
//         !cvv ||
//         !holder_name ||
//         !expiry_month ||
//         !expiry_year
//       ) {
//         return res.status(400).json({
//           error: {
//             code: "INVALID_CARD",
//             description: "Incomplete card details",
//           },
//         });
//       }

//       if (!isValidCardNumber(number)) {
//         return res.status(400).json({
//           error: {
//             code: "INVALID_CARD",
//             description: "Card number validation failed",
//           },
//         });
//       }

//       if (!isValidExpiry(expiry_month, expiry_year)) {
//         return res.status(400).json({
//           error: {
//             code: "EXPIRED_CARD",
//             description: "Card expiry date invalid",
//           },
//         });
//       }

//       paymentData.card_network = detectCardNetwork(number);
//       paymentData.card_last4 = number.slice(-4);
//     }

//     // 5️⃣ Create payment
//     const payment = await Payment.create(paymentData);

//     // 6️⃣ Simulate processing delay
//     const delay = process.env.TEST_MODE === "true"
//       ? parseInt(process.env.TEST_PROCESSING_DELAY || "1000")
//       : Math.floor(Math.random() * 5000) + 5000;

//     setTimeout(async () => {
//       const success =
//         process.env.TEST_MODE === "true"
//           ? process.env.TEST_PAYMENT_SUCCESS !== "false"
//           : Math.random() < (method === "upi" ? 0.9 : 0.95);

//       if (success) {
//         payment.status = "success";
//       } else {
//         payment.status = "failed";
//         payment.error_code = "PAYMENT_FAILED";
//         payment.error_description = "Payment could not be processed";
//       }

//       await payment.save();
//     }, delay);

//     // 7️⃣ Response
//     return res.status(201).json(payment);
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       error: {
//         code: "PAYMENT_FAILED",
//         description: "Internal server error",
//       },
//     });
//   }
// };

// // GET PAYMENT
// exports.getPayment = async (req, res) => {
//   try {
//     const merchant = req.merchant;
//     const { payment_id } = req.params;

//     const payment = await Payment.findOne({
//       where: { id: payment_id, merchant_id: merchant.id },
//     });

//     if (!payment) {
//       return res.status(404).json({
//         error: {
//           code: "NOT_FOUND_ERROR",
//           description: "Payment not found",
//         },
//       });
//     }

//     return res.status(200).json(payment);
//   } catch (err) {
//     return res.status(500).json({
//       error: {
//         code: "PAYMENT_FAILED",
//         description: "Internal server error",
//       },
//     });
//   }
// };
const { Payment, Order } = require("../models");

// helper
function generatePaymentId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let id = "pay_";
  for (let i = 0; i < 16; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

// CREATE PAYMENT (PUBLIC)
exports.createPayment = async (req, res) => {
  try {
    const { order_id, method, vpa } = req.body;

    const order = await Order.findByPk(order_id);
    if (!order) {
      return res.status(404).json({
        error: { code: "NOT_FOUND_ERROR", description: "Order not found" },
      });
    }

    if (method !== "upi") {
      return res.status(400).json({
        error: { code: "BAD_REQUEST", description: "Only UPI supported" },
      });
    }

    if (!vpa) {
      return res.status(400).json({
        error: { code: "INVALID_VPA", description: "VPA required" },
      });
    }

    const payment = await Payment.create({
      id: generatePaymentId(),
      order_id: order.id,
      merchant_id: order.merchant_id,
      amount: order.amount,
      currency: order.currency,
      method: "upi",
      vpa,
      status: "processing",
    });

    // simulate async success
    setTimeout(async () => {
      payment.status = "success";
      await payment.save();
    }, 2000);

    return res.status(201).json(payment);
  } catch (err) {
    console.error("PAYMENT ERROR:", err);
    return res.status(500).json({
      error: { code: "INTERNAL_ERROR", description: "Internal server error" },
    });
  }
};

// GET PAYMENT (PRIVATE – polling)
exports.getPayment = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const payment = await Payment.findByPk(payment_id);
    if (!payment) {
      return res.status(404).json({
        error: { code: "NOT_FOUND_ERROR", description: "Payment not found" },
      });
    }

    return res.json(payment);
  } catch (err) {
    return res.status(500).json({
      error: { code: "INTERNAL_ERROR", description: "Internal server error" },
    });
  }
};
// LIST PAYMENTS (for dashboard & transactions)
exports.listPayments = async (req, res) => {
  try {
    const merchant = req.merchant;

    const payments = await Payment.findAll({
      where: { merchant_id: merchant.id },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json(payments);
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: {
        code: "PAYMENT_FAILED",
        description: "Internal server error",
      },
    });
  }
};

