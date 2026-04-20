const { getWebAppButton } = require('./webapp');

function startHandler(bot) {
  bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "🚗 OilTrack tizimi", {
      reply_markup: {
        keyboard: [
          [getWebAppButton()]
        ],
        resize_keyboard: true
      }
    });
  });
}

module.exports = { startHandler };