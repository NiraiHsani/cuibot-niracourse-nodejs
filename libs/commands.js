const commands = {
    quote: /^!quote$/,
    news: /^!news$/,
    greeting: /^halo$/,
    follow: /^!follow(.+)/,
    quake: /^!quake$/,
    help: /^!help$/,
    harga: /^harga$/,
}

// ini untuk command command di bot sayang
// karena masang validasi di constructor main.js
module.exports = commands