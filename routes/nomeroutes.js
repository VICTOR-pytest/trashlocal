const express = require('express');
const router = express.Router();
const lixeiraController = require('../controllers/nome');








//////get////
router.get('/', lixeiraController.Getnomes);
////post//////
router.post('/', lixeiraController.creatnomes);
/////read//////
router.get('/:id', lixeiraController.readnomes);

////update//////
router.put('/:id', lixeiraController.updatenomes);


////delete/////
router.delete('/:id', lixeiraController.deletenomes);

module.exports = router;
