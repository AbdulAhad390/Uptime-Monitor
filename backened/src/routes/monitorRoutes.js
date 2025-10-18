const express = require('express');
const router = express.Router();
const monitorController = require('../controllers/monitorController');

router.post('/add', monitorController.addWebsite);
router.get('/all', monitorController.getAllWebsites);
router.delete('/delete/:id', monitorController.deleteWebsite);
router.patch('/toggle-pause/:id', monitorController.togglePause);
router.post('/check-uptime', monitorController.triggerUptimeCheck);

module.exports = router;
