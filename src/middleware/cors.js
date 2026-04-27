const cors = require("cors");

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://oil-front.netlify.app"
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

module.exports = cors(corsOptions);