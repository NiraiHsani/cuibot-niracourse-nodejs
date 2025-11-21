
require("dotenv").config()
const Cuibot = require("./app/Cuibot")

const token = process.env.TELEGRAM_TOKEN
// const bot = new TelegramBot(token, {polling: true}) dihapus karena udh yg bawah
const options = {
    polling: true
}

console.log("starting cuibot..")
const cuibot = new Cuibot(token, options)

const main = () => {
    console.log("checking feature")
    cuibot.getHelp()
    cuibot.getSticker()
    cuibot.getGreeting()
    cuibot.sendFollow()
    cuibot.getQuote()
    cuibot.getNews()
    cuibot.getQuake()
    cuibot.getHarga()
    console.log('feature readyyy!')
}

main()
console.log("bot is ready now..")

// console.log(cuibot)
