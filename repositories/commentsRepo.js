const comments = [];
exports.insert = async input => { const comment={id:comments.length+1,...input}; comments.push(comment); return comment; };
