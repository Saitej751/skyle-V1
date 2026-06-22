const Project = require("../models/Project");
const Proposal = require("../models/Proposal");

// ================= CLIENT DASHBOARD =================

exports.getClientStats = async (req, res) => {

  try {

    const clientId = req.params.clientId;

    const activeProjects =
      await Project.countDocuments({
        clientId
      });

    const hiredFreelancers =
      await Project.countDocuments({
        clientId,
        assignedFreelancer: { $ne: null }
      });

    const pendingProposals =
      await Proposal.countDocuments({
        status: "pending"
      });

    res.json({
      activeProjects,
      hiredFreelancers,
      pendingProposals
    });

  }
  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// ================= FREELANCER DASHBOARD =================

exports.getFreelancerStats = async (req, res) => {

  try {

    const freelancerId =
      req.params.freelancerId;

    const proposalsSent =
      await Proposal.countDocuments({
        freelancerId
      });

    const pendingProposals =
      await Proposal.countDocuments({
        freelancerId,
        status: "pending"
      });

    const activeProjects =
      await Proposal.countDocuments({
        freelancerId,
        status: "accepted"
      });

    res.json({

      activeProjects,

      proposalsSent,

      pendingProposals,

      totalEarnings: 0

    });

  }
  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};