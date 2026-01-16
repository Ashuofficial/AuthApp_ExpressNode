// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { login, register } = require('../controllers/authController');
const {auth, isAdmin, isStudent}=require('../middlewares/auth');

router.post('/login', login);
router.post('/register', register);

// now we create protected routes--- role specific access
router.get("/test", auth, (req, res)=>{
    res.json({
        success:true,
        message:"This is protected route for TEST purpose!!!"
    });
});

router.get("/student", auth, isStudent, (req, res)=>{
    return res.json({
        success:true,
        message:"welcome to the protected route for student!!",
    });
});

// admin route
router.get("/admin", auth, isAdmin, (req, res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected admin dashboard!!",
    });
});

router.get("/getEmail", auth, (req, res)=>{
    const id=req.user.id;
    console.log("id :",id);
    res.json({
        success:true,
        message:"We got the email id "
    })
})

module.exports = router;