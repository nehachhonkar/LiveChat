const UserModel  = require("../models/users");
const bcrypt = require('bcrypt');
const GenerateToken= require('../utils/GenerateToken');


const userRegister = async(req, res)=>{
    try{
 const {name, email, password} = req.body;

const hashPassword = await bcrypt.hash(password, 10);

const user = await UserModel.create({
    name,
    email,
    password: hashPassword
})


    res.status(201).json({
        message : "Registration successfull"
    })
    }catch (error) {
    console.log("Registration Error:", error);

    res.status(500).json({
        message: "Registration failed",
        error: error.message
    });
}
}

const userLogin = async(req, res)=>{
    try{
        const{email, password} = req.body;
        const user = await UserModel .findOne({email});

        if(!user){
           return res.status(404).json({
                message : "user not find"
        });

        }
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = GenerateToken(user._id); //jwt token

        return res.status(200).json({

            message :"User Logged in successfully",
            token: token,
            user:{
            id : user._id,
            name : user.name,
            email : user.email
            }
        });


    }catch(error){

        console.log("Login error:", error)

        return res.status(500).json({
            message :"login faild",
            error : error.message
        })
    }

}

const updateProfile  =async (req, res)=>{
    try{
        const{name, email} = req.body;
        const userId = req.user.id

        const user = await UserModel.findByIdAndUpdate(
            userId,{name, email},
            {new:true, runValidators:true}
        ).select("-password");

          if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

         return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user
        });

    }catch(error){
        console.log("user not update:", error);
       return res.status(500).json({
            success : false,
            message : "user not update"
        })
    }
}

const getallUser = async (req, res)=>{
    try{
        const users= await UserModel.find({
            _id:{$ne:req.user.id}
        }).select('-password')


        res.status(200).json({
            success : true,
            message : 'All user get successfully',
            users
        })
    }catch(error){
        console.log("All user not get:", error)

       return res.status(500).json({
            success : false,
            message : "All user not get"
        })
    }

}

module.exports = { userRegister, userLogin, updateProfile, getallUser };