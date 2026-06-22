const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerFreelancer = async (req,res)=>{

try{

const {name,email,password,skills} = req.body;

const existingUser =
await User.findOne({email});

if(existingUser){
return res.status(400).json({
message:"Email already exists"
});
}

const hashedPassword =
await bcrypt.hash(password,10);

const freelancer =
await User.create({

name,
email,
password:hashedPassword,
skills,
role:"freelancer"

});

res.status(201).json(freelancer);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

const loginFreelancer = async (req,res)=>{

try{

const {email,password} = req.body;

const user =
await User.findOne({
email,
role:"freelancer"
});

if(!user){
return res.status(404).json({
message:"Freelancer not found"
});
}

const isMatch =
await bcrypt.compare(
password,
user.password
);

if(!isMatch){
return res.status(400).json({
message:"Invalid Password"
});
}

const token =
jwt.sign(
{id:user._id},
"secretkey",
{expiresIn:"7d"}
);

res.json({
token,
user
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

module.exports={
registerFreelancer,
loginFreelancer
};