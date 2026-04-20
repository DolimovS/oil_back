function getWebAppButton() {
  return {
    text: "🚀 Ilovani ochish",
    web_app: {
      url: process.env.WEBAPP_URL, // https://domain.com
    }
  };
}

module.exports = { getWebAppButton };