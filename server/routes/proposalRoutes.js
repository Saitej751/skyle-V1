const express = require("express");
const router = express.Router();

const {
  createProposal,
  getFreelancerProposals,
  getProposals,
  acceptProposal,
  rejectProposal
} = require("../controllers/proposalController");

// CREATE proposal
router.post("/", createProposal);

// GET all proposals (optional/admin)
router.get("/", getProposals);

// GET freelancer proposals (My Proposals page)
router.get("/freelancer/:freelancerId", getFreelancerProposals);

// ACCEPT proposal
router.put("/accept/:id", acceptProposal);

// REJECT proposal
router.put("/reject/:id", rejectProposal);

module.exports = router;