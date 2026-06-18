const express = require("express");
const multer = require("multer");

const {
  signup,
  login,
  uploadProfilePic,
  getProfile,
} = require("../controllers/authController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/signup", signup);
router.post("/login", login);

router.get("/profile/:id", getProfile);

router.post(
  "/upload/:id",
  upload.single("profilePic"),
  uploadProfilePic
);

module.exports = router;