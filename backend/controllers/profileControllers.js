const UserModel = require('../models/users')

const profileControllers = async(req, res) => {
 try{
const user = await UserModel.findById(req.user.id)

if(!user){
     return res.status(404).json({
        message :"user not exist"
    })
}
return res.status(200).json({
    success : true,
    message : "user fetch successfull",
    user : user
})

 }catch(error){
     console.log("Invalid user")
    res.status(500).json({
        message : "invalid email and password"
    })

 }
}

module.exports = profileControllers;
