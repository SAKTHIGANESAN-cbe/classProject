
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

const uploadProfilePhotoFile = (req, res, next) => {
  upload.single("profilePhoto")(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    next();
  });
};

router.get("/getusers", authMiddleware, getusers);
router.get("/getuser", authMiddleware, getuserbyId);
router.patch("/updateuserprofile", authMiddleware, updateuserprofile);
router.post(
  "/upload-profile-photo",
  authMiddleware,
  uploadProfilePhotoFile,
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authMiddleware,
  getProfilePhoto
);


module.exports = router;