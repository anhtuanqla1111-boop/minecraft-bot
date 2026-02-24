const mineflayer = require('mineflayer')

function createBot() {
  const bot = mineflayer.createBot({
    host: 'play.kingmc.vn', // nếu IP khác thì sửa
    port: 25565,
    username: process.env.MC_USER,
    version: false
  })

  bot.on('spawn', () => {
    console.log('Bot đã vào server')

    // Nếu server cần login thì mở dòng dưới:
    // setTimeout(() => bot.chat('/login matkhau'), 5000)

    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('end', () => {
    console.log('Bị ngắt kết nối, reconnect sau 10s')
    setTimeout(createBot, 10000)
  })

  bot.on('error', console.log)
}

createBot()
