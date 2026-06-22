const Proposal =
require("../models/Proposal");

const getFreelancerStats =
async (req, res) => {

  try {

    const freelancerId =
      req.params.freelancerId;

    const proposalsSent =
      await Proposal.countDocuments({
        freelancerId
      });

    const activeProjects =
      await Proposal.countDocuments({
        freelancerId,
        status: "accepted"
      });

    const pendingProposals =
      await Proposal.countDocuments({
        freelancerId,
        status: "pending"
      });

    res.json({
      activeProjects,
      proposalsSent,
      pendingProposals,
      totalEarnings: 0
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  getFreelancerStats
};