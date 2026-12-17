const express = require('express');
const AppError = require('./errors/AppError');
const app = express();
app.use(express.json());
app.use((req,res,next)=>{
  const id=Number(req.get('x-user-id'));
  if(!Number.isSafeInteger(id)||id<=0) return next(new AppError('User identity required',401));
  req.userId=id; next();
});
app.use('/posts',require('./routes/posts'));
app.use((err,req,res,next)=>res.status(err.status||500).json({error:err.status?err.message:'Internal server error'}));
if(require.main===module) app.listen(3000,()=>console.log('Listening on port 3000'));
module.exports=app;
