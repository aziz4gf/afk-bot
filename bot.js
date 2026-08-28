const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'azazazaza68.aternos.me', // عنوان سيرفرك من أترنوس
  port: 57123,                  // المنفذ الخاص بسيرفرك
  username: 'AFK_Bot'
})

bot.on('spawn', () => {
  console.log('Bot successfully joined the server!')
  setInterval(() => {
    bot.setControlState('jump', true)
    setTimeout(() => bot.setControlState('jump', false), 500)
  }, 10000)
})

bot.on('error', (err) => console.log('Error:', err))
bot.on('end', () => console.log('Bot disconnected.'))