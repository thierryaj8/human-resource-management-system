const isAuthanticated = (req,res,next)=>{
    if(req.session && req.session.userId){
        return next();
    }
    res.status(401).json({ message: 'Unauthorized' });
};
const isNotAuthanticated = (req,res,next)=>{
    if(req.session && req.session.userId){
        return res.status(400).json({ message: 'Already logged in' });
    }
    next();
};

module.exports = isAuthanticated;
module.exports.isAuthanticated = isAuthanticated;
module.exports.isNotAuthanticated = isNotAuthanticated;