import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // Serve frontend files

// 🌤 Weather API
app.get("/api/weather/:city", async (req, res) => {
  const city = req.params.city;
  const url = `https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=${city}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'YOUR_API_KEY', // Replace with your RapidAPI key
      'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
    }
  };

  try {
    const response = await fetch(url, options);
    const data = await response.json();
    res.json(data);
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: "Unable to fetch weather" });
  }
});

// 🚨 SOS API
let sosLogs = [];

app.post("/api/sos", (req, res) => {
  const { name, latitude, longitude, message } = req.body;
  if (!latitude || !longitude) return res.status(400).json({ error: "Missing coordinates" });

  const log = {
    id: sosLogs.length + 1,
    name: name || "Anonymous",
    latitude,
    longitude,
    message: message || "No message",
    timestamp: new Date()
  };

  sosLogs.push(log);
  console.log("🚨 SOS Logged:", log);
  res.json({ success: true, log });
});

// Optional: Fetch last 10 SOS logs
app.get("/api/sos/logs", (req, res) => {
  res.json(sosLogs.slice(-10));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
