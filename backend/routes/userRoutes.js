
const express = require("express")
const router = express.Router();

const { registerUser, loginUser, getusers } = require("../controller/usercontroller")
const authMiddleware = require("../midlleware/authmiddleware");
const upload = require("../midlleware/uploadimagemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers", authMiddleware, getusers);
router.post(
  "/upload-profile-photo",
  authMiddleware,
  upload.single("profilePhoto"),
  uploadprofilephoto
);

router.get

module.exports = router;