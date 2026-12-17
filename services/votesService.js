const postsRepo = require('../repositories/postsRepo');
const votesRepo = require('../repositories/votesRepo');
const AppError = require('../errors/AppError');
exports.castVote = async (postId, userId) => {
  const post = await postsRepo.findById(postId);
  if (!post) throw new AppError('Post not found', 404);
  const existing = await votesRepo.find(postId, userId);
  if (existing) throw new AppError('You have already voted on this post', 409);
  return votesRepo.insert(postId, userId);
};
