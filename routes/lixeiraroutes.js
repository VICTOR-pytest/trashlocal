const express = require('express');
const router = express.Router();
const lixeiraController = require('../controllers/lixeira');








//////get////
router.get('/', lixeiraController.getlixeira);
////post//////
router.post('/', lixeiraController.creatlixeira);
/////read//////
router.get('/:id', lixeiraController.readlixeira);

////update//////
router.put('/:id', lixeiraController.updatelixeira);


////delete/////
router.delete('/:id', lixeiraController.deletelixeira);

module.exports = router;
