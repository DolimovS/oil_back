const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true,
});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🚗 OilTrack", {
    reply_markup: {
      keyboard: [
        [
          {
            text: "🚀 Ilovani ochish",
            web_app: {
              url: process.env.WEBAPP_URL,
            },
          },
        ],
      ],
      resize_keyboard: true,
    },
  });
});

console.log("🤖 Bot ishlayapti...");

module.exports = bot;