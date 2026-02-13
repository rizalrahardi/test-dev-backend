const express = require("express");
const router = express.Router();

const utilsController = require("../controllers/utilsController");

router.post("/check-anagram", utilsController.checkAnagram);
router.get("/format-json", utilsController.formatJson);

module.exports = router;