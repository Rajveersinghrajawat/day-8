const rateLimit = require('express-rate-limit');

const LoginLimit = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 3,
    message: {
        success: false,
        message: "Too many login attempts, try again later Affter 5 Mint."
    },
    standardHeaders: true,
    legacyHeaders: false
})

module.exports = { LoginLimit };