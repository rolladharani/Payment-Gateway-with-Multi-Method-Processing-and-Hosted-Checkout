const { Merchant } = require("../models");

async function authMiddleware(req, res, next) {
  try {
    const apiKey = req.header("X-Api-Key");
    const apiSecret = req.header("X-Api-Secret");

    if (!apiKey || !apiSecret) {
      return res.status(401).json({
        error: {
          code: "AUTHENTICATION_ERROR",
          description: "Invalid API credentials",
        },
      });
    }

    const merchant = await Merchant.findOne({
      where: {
        api_key: apiKey,
        api_secret: apiSecret,
        is_active: true,
      },
    });

    if (!merchant) {
      return res.status(401).json({
        error: {
          code: "AUTHENTICATION_ERROR",
          description: "Invalid API credentials",
        },
      });
    }

    // Attach merchant to request for later use
    req.merchant = merchant;

    next();
  } catch (error) {
    return res.status(500).json({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        description: "Authentication failed",
      },
    });
  }
}

module.exports = authMiddleware;
