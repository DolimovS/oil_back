require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./src/models/User");

async function seed() {
  try {
    console.log("Connecting...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected");

    await User.deleteMany({});

    const users = [
      {
        username: "usta1",
        password: await bcrypt.hash("Dolimov71", 10),
      },
      {
        username: "usta2",
        password: await bcrypt.hash("123456", 10),
      },
    ];

    await User.insertMany(users);

    console.log("✅ Ustalar qo‘shildi");

    process.exit();
  } catch (err) {
    console.log("❌ Error:", err.message);
    process.exit(1);
  }
}

seed();