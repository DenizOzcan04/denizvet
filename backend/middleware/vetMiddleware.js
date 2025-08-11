// middleware/vetMiddleware.js
module.exports = (req, res, next) => {
  if (req.user && req.user.role === 'vet') {
    next();
  } else {
    return res.status(403).json({ message: 'Yetkisiz erişim' });
  }
};
