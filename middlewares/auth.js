// authentication, isStudent, isAdmin--3 middlewares

const jwt=require('jsonwebtoken');
require("dotenv").config();

exports.auth=async(req, res, next)=>{
    try{
        // extract jwt token - we have almost 3 ways for it- header, cookies, req body
        console.log("cookie :", req.cookies.token);
        console.log("body :", req.body.token);
        console.log("header :", req.header["Authorization"]);
        const token = req.body.token || req.cookies.token ||
         req.header["Authorization"].replace("Bearer ", "") ;

         console.log("received token-", token);

        if(!token || token==undefined){
           return res.status(401).json({
                success:false,
                message:"Token is missing!!"
            });
        }

        // verify the token
        try{
            const decode=jwt.verify(token , process.env.JWT_SECRET);
            console.log(decode);

            req.user=decode;
        }catch(err){
            return res.status(401).json({
                success:false,
                message:'token is invalid',
            });
        }
        next();
    }catch(err){
        return res.status(401).json({
            success:false,
            message:"something went wrong while verifying the token!!"
        });
    }
}

exports.isStudent=async(req, res, next)=>{
    try{
        if(req.user.role!=="Student"){
            return res.status(401).json({
                success:false,
                message:"You'r not authorized to access student dashboard!!"
            });
        }
        next();
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"User role is not matching!!"
        });
    }
}

exports.isAdmin=async(req, res, next)=>{
    try{
        if(req.user.role!=="Admin"){
            return res.status(401).json({
                success:false,
                message:"you are not allowed to access Admin UI!!"
            });
        }
        next();
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"Not able to verify user is Admin!!"
        });
    }
}