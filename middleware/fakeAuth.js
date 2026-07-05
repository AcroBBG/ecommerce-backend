const fakeAuth = (req, res, next) => {
    req.user = { id: 'dummy_customer_67890' };
    next();
  };
  
  module.exports = fakeAuth;