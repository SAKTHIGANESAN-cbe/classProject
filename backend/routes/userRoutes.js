const express = require("express")
const router = express.Router();

const {registerUser,loginuser,getUser } = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post("/login",loginuser)
router.post("/getusers",getUser)
module.exports = router;
