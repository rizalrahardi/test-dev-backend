const express = require("express");
const router = express.Router();

const petsController = require("../controllers/petsController");

router.get("/", petsController.getPets);
router.get("/favorites", petsController.getFavorites);
router.get("/palindromes", petsController.getPalindromes);
router.get("/count-by-type", petsController.countByType);
router.post("/add-rino", petsController.addRino);
router.put("/cat-update", petsController.catUpdate);

module.exports = router;