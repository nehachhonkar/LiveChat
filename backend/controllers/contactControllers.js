const Contact = require("../models/contact")

const getMyContact = async(req, res)=>{

    try{

        const getContact = await Contact.find({

            userId : req.user.id
            })

            if(getContact.length === 0){
               return res.status(400).json({
                success : false,
                message : "No contact found"
               });

            }
            res.status(200).json({
                success : true,
                message : "Successfull fetch contact",
                contact : getContact
            })



    }catch(error){
        console.log("error in getting contact:", error)
        res.status(500).json({
        success : false,
        message : "unable to get contact"

        })
    }

}

module.exports = {getMyContact};