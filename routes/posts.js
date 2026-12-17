const router = require('express').Router();
const controller = require('../controllers/postsController');
const validate = require('../validators/postsValidator');
const wrap = fn => (req,res,next) => Promise.resolve(fn(req,res)).catch(next);
router.patch('/:id',validate.edit,wrap(controller.edit));
router.post('/:id/votes',wrap(controller.vote));
router.post('/:id/comments',validate.comment,wrap(controller.comment));
module.exports = router;
