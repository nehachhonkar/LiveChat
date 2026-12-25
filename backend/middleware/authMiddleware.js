const jwt = require('jsonwebtoken');
const UserModel = require('../models/users');


const authMiddleware = async(req, res, next) => {
const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        });
    }

try{

const actualToken = token.split(" ")[1]
const decoded= jwt.verify(actualToken , process.env.JWT_SECRET)
req.user= decoded;

next();

}catch(error){

    res.status(401).json({
        message : "invalid and expire token"

    });
}

}

module.exports= authMiddleware