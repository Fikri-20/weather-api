import express from "express";
import dotenv from "dotenv";
import weatherRouter from "./routes/weatherRoutes.js";
import rateLimiter from "./rateLimit.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(rateLimiter);

app.use("/weather", weatherRouter);

app.listen(3001, () => {
  console.log("Server is running ....");
});
