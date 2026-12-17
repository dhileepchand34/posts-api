const posts = require('../services/postsService');
const votes = require('../services/votesService');
const comments = require('../services/commentsService');
exports.edit = async (req,res) => res.json({data:await posts.editPost(Number(req.params.id),req.userId,req.body)});
exports.vote = async (req,res) => res.status(201).json({data:await votes.castVote(Number(req.params.id),req.userId)});
exports.comment = async (req,res) => res.status(201).json({data:await comments.addComment(Number(req.params.id),req.userId,req.body.body)});
