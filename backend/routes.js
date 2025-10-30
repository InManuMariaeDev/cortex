const express = require("express");
const multerConfig = require("./middleware/multerMiddleware");
const imageUploadController = require("./controller/multerController");

const router = express.Router();

router.post("/upload", multerConfig.single("file"), imageUploadController);

module.exports = router;
