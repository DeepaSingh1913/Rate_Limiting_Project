import RateLimit from "../models/rateLimit.model.js";

export const rateLimiter = async (req, res, next) => {
  try {
    const userId = req.headers.userid;

    if (!userId) {
      return res.status(400).json({
        message: "userId header is required"
      });
    }

    const ip = req.ip;

    const USER_LIMIT = 5;
    const IP_LIMIT = 20;

    
    const userRate = await RateLimit.findOneAndUpdate(
      { key: userId, type: "USER" },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );

    if (userRate.count > USER_LIMIT) {
      return res.status(429).json({
        message: "User rate limit exceeded (5 requests per minute)"
      });
    }
    const ipRate = await RateLimit.findOneAndUpdate(
      { key: ip, type: "IP" },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );

    if (ipRate.count > IP_LIMIT) {
      return res.status(429).json({
        message: "IP rate limit exceeded (20 requests per minute)"
      });
    }

    next();
  } catch (error) {
    console.error("Rate limiter error:", error);
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};
