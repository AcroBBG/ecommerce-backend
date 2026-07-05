const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
  
    if (err.name === 'CastError') {
      return res.status(404).json({ success: false, message: `Resource not found with id of ${err.value}` });
    }
  
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors).map(val => val.message).join(', ');
      return res.status(400).json({ success: false, message });
    }
  
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
      success: false,
      message: err.message || 'Internal Server Error'
    });
  };
  
  module.exports = errorHandler;