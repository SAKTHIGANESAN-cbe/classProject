
const express = require("express")
const router = express.Router();

const {
  getusers,
  getuserbyId,
  updateuserprofile,
  uploadProfilePhoto,
  getProfilePhoto
} = require("../controller/usercontroller")
const authMiddleware = require("../midlleware/authmiddleware");
const upload = require("../midlleware/uploadimagemiddleware");

router.get("/getusers", authMiddleware, getusers);
router.get("/getuser", authMiddleware, getuserbyId);
router.patch("/updateuserprofile", authMiddleware, updateuserprofile);
router.post(
  "/upload-profile-photo",
  authMiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authMiddleware,
  getProfilePhoto
);


module.exports = router;