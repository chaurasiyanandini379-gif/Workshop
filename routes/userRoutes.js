const express = require("express");
const { registerUser, loginUser } = require("../controller/userController");
const ensureDatabaseReady = require("../middleware/dbReady");

const router = express.Router();

router.post("/register", ensureDatabaseReady, registerUser);
router.post("/login", ensureDatabaseReady, loginUser);

module.exports = router;
