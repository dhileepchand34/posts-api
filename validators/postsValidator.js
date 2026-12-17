const AppError = require('../errors/AppError');
exports.edit = (req,res,next) => {
  const {title,body} = req.body || {};
  if ((title === undefined && body === undefined) || [title,body].some(v=>v!==undefined&&(typeof v!=='string'||!v.trim()))) return next(new AppError('Invalid changes',422));
  req.body = {...(title!==undefined?{title}:{}),...(body!==undefined?{body}:{})}; next();
};
exports.comment = (req,res,next) => {
  if(typeof req.body?.body !== 'string' || !req.body.body.trim()) return next(new AppError('Body is required',422)); next();
};
