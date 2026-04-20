const cors = require("cors");

const corsOptions = {
  origin: (origin, callback) => {
    // development uchun hamma ruxsat
    const allowedOrigins = [
      "http://localhost:5173",
      "http://localhost:3000",
      "https://oil-front.netlify.app"
    ];

    // postman yoki mobile app uchun origin yo‘q bo‘lishi mumkin
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("CORS blocked"), false);
  },

  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};

module.exports = cors(corsOptions);