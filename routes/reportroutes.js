const express = require('express');
const router = express.Router();
const lixeiraController = require('../controllers/report');








//////get////
router.get('/', lixeiraController.getreport);
////post//////
router.post('/', lixeiraController.createreport);
/////read//////
router.get('/:id', lixeiraController.readreport);

////update//////
router.put('/:id', lixeiraController.updatereport);


////delete/////
router.delete('/:id', lixeiraController.deletereport);

module.exports = router;
