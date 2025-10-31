const express = require("express")
const { joinUser, getUser } = require("../controllers/userControllers")
const router = express.Router()

router.post('/join',joinUser);
router.get('/',getUser)

module.exports = router