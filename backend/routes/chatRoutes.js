const express = require("express");
const router = express.Router();

const { setMessage, getMessage } = require('../controllers/chatControllers');
const authMiddleware = require('../middleware/authMiddleware');

router.post("/send", authMiddleware, setMessage);
router.get("/messages/:receiverId", authMiddleware, getMessage);

module.exports = router;