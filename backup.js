// listener untuk semua message apapun pesannya
// bot.on("message", async (data) => {
//     if(data.text !== "!halo") {
//     const botProfile = await bot.getMe()

//     bot.sendMessage(data.from.id, `Halo, Perkenalkan saya adalah ${botProfile.
//         first_name}! \nAda yang bisa saya bantu?`)
//     }

        // kalo lainnya bot on listener dinyalain maka, ini tetep mati 
//     // if(data.text == "halo") {
//     //     // itu manggil id, terus koma message yang mau dikasih
//     //     bot.sendMessage(data.from.id, `Halo jugaa ${data.from.first_name} ${data.from.last_name}`)
//     // }

// })
const TelegramBot = require("node-telegram-bot-api")
// ini listener untuk message spesifik stiker only
// bot.on itu listener 
bot.on("sticker", (data) => {
    bot.sendMessage(data.from.id, "🥰")
})

// spesifik hanya ketika user ketik !halo
bot.onText(/^!halo$/, (data) => {
    bot.sendMessage(data.from.id, "Halo juga bebebkuu!💓")
})

// regex regular expresson (/^!follow(.+)/ ambil index setelah follow, dipecah jadi array index ke 1 
// ketika user !follow testing, maka kata2 testing akan dipanggil lagi
bot.onText(/^!follow(.+)/, (data, after) => {
    console.log(after)
    bot.sendMessage(data.from.id, `kamu mengatakan :${after[1]}`)
})

// fatching quotes api
bot.onText(/!quote/, async(data) => {
    const quoteEndpoint = "https://api.kanye.rest"
    try {
    const apiCall = await fetch(quoteEndpoint)
    const { quote } = await apiCall.json()

    bot.sendMessage(data.from.id, quote)
    }
    catch(error){
        console.error(error)
        bot.sendMessage(data.from.id, "Maaf, coba ulangi lagi 🙏")
    }
})

bot.onText(/^!news$/, async(data) => {
    const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
    bot.sendMessage(data.from.id, "mohon tunggu sebentar yaa..")
    try{
        const apiCall = await fetch(newsEndpoint)
        const response = await apiCall.json()
        const maxNews = 2


        for(let i = 0; i < maxNews; i++) {
            const news = response.posts[i]
            const {title, image, headline} = news
            // console.log(news.title) awasin bareng bawah
            bot.sendPhoto(data.from.id, image, {caption: `Judul: ${title},
                \nHeadline: ${headline}` })

        }
        // bot.sendMessage(data.from.id, "isi berita...") awasin 
    }catch(error) {
        console.error(error)
    }

})


//   Infogempa: {
//     gempa: {
//       Tanggal: '20 Nov 2025',
//       Jam: '09:49:13 WIB',
//       DateTime: '2025-11-20T02:49:13+00:00',
//       Coordinates: '0.45,120.47',
//       Lintang: '0.45 LU',
//       Bujur: '120.47 BT',
//       Magnitude: '4.5',
//       Kedalaman: '5 km',
//       Wilayah: 'Pusat gempa berada di laut 39 km barat daya Parigi Moutong',
//       Potensi: 'Gempa ini dirasakan untuk diteruskan pada masyarakat',  
//       Dirasakan: 'II-III Tolitoli',
//       Shakemap: '20251120094913.mmi.jpg'
    