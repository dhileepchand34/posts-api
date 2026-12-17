const votes = [];
exports.find = async (postId,userId) => votes.find(v => v.postId === postId && v.userId === userId);
exports.insert = async (postId,userId) => { const vote={id:votes.length+1,postId,userId}; votes.push(vote); return vote; };
