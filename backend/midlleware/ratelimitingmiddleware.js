const reatelimit = require("express-fate-limit");

const limiter = reatelimit({
    windowsMS : 2*60*1000,
    limit : 5,
    message : "only you have 5 limit ",
    standardHeaders : "draft-8",
    legacyHeaders: false,   
})
module.exports= {limiter};