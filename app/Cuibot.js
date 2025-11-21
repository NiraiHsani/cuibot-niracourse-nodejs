const TelegramBot = require("node-telegram-bot-api")
const commands = require("../libs/commands")
const {helpTextMessage, invalidCommandMessage} = require("../libs/constant")

class Cuibot extends TelegramBot {
    constructor(token, options) {
        super(token, options)
        this.on("message", (data) => {
            console.log(`Invalid Command Executed By ${data.
                from.username} => ${data.text}`)
            const isInCommand = Object.values(commands).some(keyword =>
                keyword.test(data.text))
                console.log("apakah ada di dalam command -> " + isInCommand)
                if(!isInCommand) {
                    this.sendMessage(data.from.id, invalidCommandMessage, {
                        reply_markup: {
                            inline_keyboard:[
                            [
                            {
                                text: "Panduan Pengguna",
                                callback_data: "go_to_help"
                            }    
                            ]
                        ]
                        }
                    })
                }
                // disini mau comparasi, command
        })
        // listener callback query, go_to_help
        this.on("callback_query", (callback) => {
            const callbackName = callback.data
            if(callbackName == "go_to_help") {
                this.sendMessage(callback.from.id, helpTextMessage)
            }
        })
    } 
    getSticker() {
        this.on("sticker", (data) => {
            console.log("getSticker Executed By " + data.from.username)
            this.sendMessage(data.from.id, data.sticker.emoji)
        })
    }
    // nyoba selain pake get
    getGreeting() {
        this.onText(commands.greeting, (data) => {
            console.log("getGreeting Executed By " + data.from.username)
            this.sendMessage(data.from.id, "Halo juga bebebkuu!💓")
        })
    }
    sendFollow() {
        this.onText(commands.follow, (data, after) => {
            console.log("sendFollow Executed By " + data.from.username)
            this.sendMessage(data.from.id, `kamu mengatakan :${after[1]}`)
        })
    }
    getQuote() {
        this.onText(commands.quote, async (data) => {
            console.log("getQuote Executed By " + data.from.username)
            const quoteEndpoint = "https://api.kanye.rest"
            try {
                const apiCall = await fetch(quoteEndpoint)
                const { quote } = await apiCall.json()

                this.sendMessage(data.from.id, quote)
            }
            catch (error) {
                console.error(error)
                this.sendMessage(data.from.id, "Maaf, coba ulangi lagi 🙏")
            }
        })

    }
    getNews() {
        this.onText(commands.news, async (data) => {
            console.log("getNews Executed By " + data.from.username)
            const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
            this.sendMessage(data.from.id, "mohon tunggu sebentar yaa..")
            try {
                const apiCall = await fetch(newsEndpoint)
                const response = await apiCall.json()
                const maxNews = 2


                for (let i = 0; i < maxNews; i++) {
                    const news = response.posts[i]
                    const { title, image, headline } = news
                    // console.log(news.title) awasin bareng bawah
                    this.sendPhoto(data.from.id, image, {
                        caption: `Judul: ${title},
                \nHeadline: ${headline}`
                    })

                }
                // this.sendMessage(data.from.id, "isi berita...") awasin 
            } catch (error) {
                console.error(error)
            }

        })
    }
    // ambil data bmkg
    getQuake() {
        const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"
        try {
        this.onText(commands.quake, async(data) => {
            console.log("getQuake Executed By " + data.from.username)
            const apiCall = await fetch(quakeEndpoint)
            const response = await apiCall.json()
            const { gempa } = response.Infogempa
            const { Wilayah, Magnitude, Tanggal, Jam, Kedalaman,
                Shakemap} = gempa
            
            const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/" +
            Shakemap
            
            // this.sendPhoto(data.from.id, imgSourceUrl, {
            //     caption:
                this.sendPhoto(data.from.id, imgSourceUrl, { 
                    caption : `
                
                Info Gempa Terbaru ${Tanggal} / ${Jam} :
                    \nWilayah: ${Wilayah}\nBesaran: ${Magnitude} SR\nKedalaman: ${Kedalaman}
                
                 `})
        })
        }catch (error) {
            console.error(error)
        }
    }
    getHarga() {
        this.onText(commands.harga, (data) => {
            console.log("getHarga Executed By " + data.from.username)
            this.sendMessage(data.from.id, "Halo Kak, mau tanya harga apa aja kak?💓")
        })
    }
    getHelp() {
        this.onText(commands.help, async(data) => {
            // const botProfile = await this.getMe()
            this.sendMessage(data.from.id, invalidCommandMessage)
        })
    }
}

module.exports = Cuibot