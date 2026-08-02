const express = require("express");

const router = express.Router();

const {
  getProfile,
} = require("../controllers/githubController");

router.get("/:username", getProfile);

module.exports = router;