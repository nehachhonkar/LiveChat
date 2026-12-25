const jwt = require('jsonwebtoken');

 
 const GenerateToken = (userId) => {
   return jwt.sign(
     
     {id : userId},
     process.env.JWT_SECRET,
    {expiresIn: "1d"}
     
   )
 }
 
module.exports= GenerateToken