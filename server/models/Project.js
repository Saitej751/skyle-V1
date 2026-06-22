const mongoose =
require("mongoose");

const projectSchema =
new mongoose.Schema({

  title: String,

  budget: Number,

  deadline: String,

  description: String,

  skills: String,

  status: String,

  clientId: String

},
{
  timestamps: true
});

module.exports =
mongoose.model(
  "Project",
  projectSchema
);