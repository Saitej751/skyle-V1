const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerClient = async (req,res)=>{

try{

const {
name,
email,
password,
companyName
}
=
req.body;

const existingUser =
await User.findOne({email});

if(existingUser){
return res.status(400).json({
message:"Email already exists"
});
}

const hashedPassword =
await bcrypt.hash(password,10);

const client =
await User.create({

name,
email,
password:hashedPassword,
companyName,
role:"client"

});

res.status(201).json(client);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

const loginClient = async (req,res)=>{

try{

const {email,password} = req.body;

const user =
await User.findOne({
email,
role:"client"
});

if(!user){
return res.status(404).json({
message:"Client not found"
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
registerClient,
loginClient
};