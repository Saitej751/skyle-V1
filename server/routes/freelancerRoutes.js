const express = require("express");

const router = express.Router();

const {
registerFreelancer,
loginFreelancer
}
=
require("../controllers/freelancerController");

router.post(
"/register",
registerFreelancer
);

router.post(
"/login",
loginFreelancer
);

module.exports = router;