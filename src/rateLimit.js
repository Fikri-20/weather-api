import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  limit: 6, // for testing
  message: { error: "Too many requests, slow down." },
});

export default limiter;
