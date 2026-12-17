const posts = [
  {id:1,authorId:1,title:'Fresh post',createdAt:Date.now(),locked:false,commentCount:0},
  {id:2,authorId:2,title:'Old post',createdAt:Date.now()-172800000,locked:false,commentCount:0},
  {id:3,authorId:3,title:'Locked post',createdAt:Date.now(),locked:true,commentCount:0}
];
exports.findById = async id => posts.find(p => p.id === Number(id));
exports.update = async (id, changes) => Object.assign(await exports.findById(id), changes);
exports.incrementCommentCount = async id => { (await exports.findById(id)).commentCount++; };
