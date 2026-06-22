const Proposal = require("../models/Proposal");

// =========================
// CREATE PROPOSAL
// =========================
const createProposal = async (req, res) => {
  try {
    const { projectId, freelancerId, bidAmount, coverLetter, status } = req.body;

    console.log("Incoming Proposal:", req.body);

    if (!projectId || !freelancerId || !bidAmount || !coverLetter) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const proposal = new Proposal({
      projectId,
      freelancerId,
      bidAmount,
      coverLetter,
      status: status || "pending",
    });

    await proposal.save();

    res.status(201).json({
      message: "Proposal created successfully",
      proposal,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// GET FREELANCER PROPOSALS (MY PROPOSALS)
// =========================
const getFreelancerProposals = async (req, res) => {
  try {
    const { freelancerId } = req.params;

    const proposals = await Proposal.find({ freelancerId })
      .populate("projectId")
      .sort({ createdAt: -1 });

    res.status(200).json(proposals);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// GET ALL PROPOSALS (optional)
// =========================
const getProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find()
      .populate("projectId")
      .populate("freelancerId");

    res.status(200).json(proposals);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// ACCEPT PROPOSAL
// =========================
const acceptProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findByIdAndUpdate(
      req.params.id,
      { status: "accepted" },
      { new: true }
    );

    res.json(proposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =========================
// REJECT PROPOSAL
// =========================
const rejectProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    res.json(proposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =========================
// EXPORTS
// =========================
module.exports = {
  createProposal,
  getFreelancerProposals,
  getProposals,
  acceptProposal,
  rejectProposal,
};