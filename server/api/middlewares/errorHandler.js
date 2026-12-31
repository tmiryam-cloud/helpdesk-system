export default function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  let message = err.message;

  if (statusCode === 500) {
    console.error(err);
    message = "Internal server error";
 
  }

  res.status(statusCode).json({ success: false, message: message});
}