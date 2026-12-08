const reatelimit = require("express-rate-limit");

const limiter = reatelimit({
    windowMs : 2*60*1000,
    limit : 100,
    message : "only you have 100 limit ",
    standardHeaders : "draft-8",
    legacyHeaders: false,   
})
module.exports= {limiter};