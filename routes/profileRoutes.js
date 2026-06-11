const express = require("express");
const { saveProfile, updateProfile, getProfile, deleteProfile } = require("../controller/profileController");
const { verifyToken } = require("../middleware/auth");
const ensureDatabaseReady = require("../middleware/dbReady");

const router = express.Router();

router.post("/profile", ensureDatabaseReady, verifyToken, saveProfile);
router.put("/profile", ensureDatabaseReady, verifyToken, updateProfile);
router.get("/profile", ensureDatabaseReady, verifyToken, getProfile);
router.delete("/profile", ensureDatabaseReady, verifyToken, deleteProfile);

module.exports = router;
