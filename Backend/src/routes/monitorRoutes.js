const express = require('express');
const router = express.Router();
const monitorController = require('../controllers/monitorController');

router.post('/add', monitorController.addWebsite);
router.get('/all', monitorController.getAllWebsites);
router.delete('/delete/:id', monitorController.deleteWebsite);
router.patch('/toggle-pause/:id', monitorController.togglePause);

module.exports = router;
