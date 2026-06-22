const express = require("express");

const router = express.Router();

const {
  getClientStats,
  getFreelancerStats
} = require("../controllers/dashboardController");

router.get(
  "/client/:clientId",
  getClientStats
);

router.get(
  "/freelancer/:freelancerId",
  getFreelancerStats
);

module.exports = router;