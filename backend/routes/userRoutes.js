const express = require('express');
const router = express.Router();

const UserModel = require('../models/users');
const authMiddleware = require('../middleware/authMiddleware');
const { userRegister, userLogin,  updateProfile, getallUser } = require('../controllers/userControllers');


//API
router.post("/register", userRegister);
router.post("/login", userLogin)
router.put("/profile", authMiddleware, updateProfile);
router.get("/profile", authMiddleware, async(req, res)=>{

   try{
    const user = await UserModel.findById(req.user.id)
    .select('-password');

    if(!user){
       return res.status(404).json({
            message : "user not found"
        })
    }
    res.status(200).json({
        success :true,
        message :"fetch user record successfully!",
        user :user

      })
    }catch(error){
        res.status(500).json({
           success:false,
           message :"server error"
        })
    }
});
router.get("/all-users", authMiddleware, getallUser);
module.exports = router;