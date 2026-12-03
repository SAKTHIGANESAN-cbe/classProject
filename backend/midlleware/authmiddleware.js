const jwt = require("jsonwebtoken")
const User = require("../model/user")

const authMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        })
    }

    try {
        req.user = jwt.verify(
            authorization.slice(" ",[1]),
            process.env.JWT_SECRET
        )
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }
}

module.exports = authMiddleware