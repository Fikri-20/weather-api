import express from "express";
import axios from "axios";
import client from "../redisClient.js";

const weatherRouter = express.Router();

weatherRouter.get("/", async (req, res) => {
  const city = req.query.city;
  if (!city)
    return res
      .status(400)
      .json({ message: "please enter a city to get its weather data!" });

  const cachedData = await client.get(`weather:${city}`);
  if (cachedData) {
    console.log("Cache hit! HA!");
    return res.status(200).json(JSON.parse(cachedData));
  }

  console.log("Cache Miss| NOO");
  try {
    const response = await axios.get(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${process.env.WEATHER_API_KEY}&unitGroup=metric&include=current`,
    );
    await client.set(`weather:${city}`, JSON.stringify(response.data), {
      EX: 43200,
    });
    res.status(200).json(response.data);
  } catch (e) {
    const status = e.response?.status || 500;
    res.status(status).json({ error: e.message });
  }
});

export default weatherRouter;
