const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require("../controllers/projectController");

// Create Project
router.post("/", createProject);

// Get All Projects (for Freelancer Browse Projects)
router.get("/", getAllProjects);

// Get Client Projects
router.get("/:clientId", getProjects);

// Get Single Project
router.get("/single/:id", getProjectById);

// Update Project
router.put("/:id", updateProject);

// Delete Project
router.delete("/:id", deleteProject);

module.exports = router;