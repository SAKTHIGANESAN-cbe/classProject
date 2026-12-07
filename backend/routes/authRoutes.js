const express = require("express")
const router = express.Router();

const { registerUser, loginUser, getusers, updateuserprofile } = require("../controller/usercontroller")
const authMiddleware = require("../midlleware/authmiddleware");
const roleMiddleware = require("../midlleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers", roleMiddleware, getusers);
router.patch("/updateuserprofile",authMiddleware,updateuserprofile)
module.exports = router;