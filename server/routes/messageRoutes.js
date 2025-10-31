const express = require('express')
const { createMessage , getMessage  } = require('../controllers/messageControllers')
const router = express.Router()

router.post('/',createMessage);
router.get('/',getMessage);

module.exports = router