const Message = require('../models/message');

const setMessage = async(req, res)=>{

    try{
        const sender = req.user.id;
        const {receiver, message} = req.body

        if(!sender || !receiver || !message){
          return  res.status(400).json({
                message : "message not create"
            })
        }

        const saveMessage = await Message.create({
            sender,
            receiver,
            message

        })

       return res.status(201).json({
            success :true,
            message : "message send successfully",
            data : saveMessage
        })

    }catch(error){

    console.log("Full error:", error);

        return res.status(500).json({
            success : false,
            message : "message error"
        })

    }

}


const getMessage = async (req, res)=>{

        try{
            const sender = req.user.id;
            const receiver = req.params.receiverId

            const message = await Message.find({

                $or:[
                    {sender : sender, receiver : receiver},
                    {sender : receiver, receiver : sender}
                ]
            }).sort({ createdAt : 1});


            return res.status(200).json({
                success : true,
                message : "Msg Get Successfully",
                data : message
            })
        }catch(error){
            console.log("Server Error:", error);
            return res.status(500).json({
                success : false,
                message : "show server error"
            })

        }
}

module.exports = { setMessage, getMessage };