const express = require('express');
const router = express.Router();

const { getMyContact } = require('../controllers/contactControllers');
const authMiddleware = require('../middleware/authMiddleware');

router.get("/", authMiddleware, getMyContact);

module.exports = router;

