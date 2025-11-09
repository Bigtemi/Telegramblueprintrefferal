const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, {polling: true});

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id,
        `🚀 Welcome to the FREE Forex Class!\n\n` +
        `Step 1️⃣: Register with our broker using this link:\n` +
        `${process.env.REFERRAL_LINK}\n\n` +
        `Step 2️⃣: Send a screenshot of your confirmation to unlock access, or use a sample screenshot below.`,
        {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "Use Sample Screenshot", callback_data: "sample_screenshot" }]
                ]
            }
        }
    );
});

bot.on('callback_query', (query) => {
    const chatId = query.message.chat.id;
    if(query.data === "sample_screenshot") {
        bot.sendMessage(chatId,
            `✅ Verified using sample screenshot! Welcome to the class.\n` +
            `Here’s your private Telegram channel link: ${process.env.CHANNEL_ID}`
        );
    }
});

bot.on('photo', (msg) => {
    bot.sendMessage(msg.chat.id,
        `✅ Verified! Welcome to the class.\n` +
        `Here’s your private Telegram channel link: ${process.env.CHANNEL_ID}`
    );
});

module.exports = bot;
