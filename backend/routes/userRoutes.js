const express = require("express")
const router = express.Router();

const { registerUser, loginUser, getusers } = require("../controller/usercontroller")
const authMiddleware = require("../midlleware/authmiddleware")

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers", authMiddleware, getusers);
module.exports = router;