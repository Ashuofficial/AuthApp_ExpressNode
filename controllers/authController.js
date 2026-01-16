const bcrypt = require('bcrypt');
const User = require('../models/User');
const jwt=require("jsonwebtoken");
require("dotenv").config();


// controllers/authController.js
const login = async (req, res) => {
  // Logic for login
  try {
    // Data fetch
    const {email, password} = req.body;

    // validation on email and password-- are they valid even
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Enter the email and password!!",
      });
    }

    // check if email is registered or not
    let userEntry=await User.findOne({ email });
    if (!userEntry) {
      return res.status(401).json({
        success: false,
        message: "Email not found Signup yourself!!!",
      });
    }

    const payload={
      email:userEntry.email,
      id:userEntry._id,
      role:userEntry.role,
    }

    // verify user pass with hashed password and generate jwt token
    if(await bcrypt.compare(password, userEntry.password)){
      // password match -- we create jwt token here 
      let token = jwt.sign(payload, process.env.JWT_SECRET, 
                            {
                              expiresIn:"2h",
                            });
      userEntry=userEntry.toObject();
      userEntry.token=token;
      userEntry.password=undefined;
      const options={
        expires:new Date(Date.now() + 3 * 24 * 60 * 60 *1000 ),
        httpOnly:true,
      };

      // we are creating cookie here 
      // res.cookie("token", token, options).status(200).json({
      //   success:true,
      //   token,
      //   userEntry,
      //   message:"Login successful, jwt & cookie created"
      // });
         res.status(200).json({
        success:true,
        token,
        userEntry,
        message:"Login successful, jwt & cookie created"
      });
    }else{
      // password does not match
      return res.status(403).json({
        success:false,
        message:"You entered wrong password!!!",
      });
    };

  } catch (err) {
    console.log(err);
      return res.status(500).json({
        success:false,
        message:`login failure ${err.message}`,
      })
  }
};

const register = async (req, res) => {
  // Logic for register
  try {
    const { name, email, password, role } = req.body;
    // check if user already exists or not 
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "(email) user already exists!!!"
      });
    };

    // secure password- using bcrypt hash function with data and salt as arg
    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(password, 10);
    } catch (e) {
      return res.status(500).json({
        success: false,
        message: 'error in hashing the password!!!'
      });
    }

    // create user entry on db 
    const user = await User.create({
      name, email, password: hashedPassword, role
    });

    return res.status(200).json({
      success: true,
      message: "User added successfully on db!!"
    })

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Error in creating the entry!!"
    })
  }

};

module.exports = { login, register };