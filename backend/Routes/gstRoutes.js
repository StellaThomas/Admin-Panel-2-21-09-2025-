const express = require('express');
const router = express.Router();
const gstController = require('../controllers/gstController');


router.post('/', gstController.createGST);
router.get('/', gstController.listGST);
router.put('/:id', gstController.updateGST);
router.delete('/:id', gstController.deleteGST);


module.exports = router;