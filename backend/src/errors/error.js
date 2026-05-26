export const notFount = (req, resp, next) => {
  console.log("errr");
  // console.log(err.sta);
  console.log(req.originalUrl);
  // console.log(resp.statusCode);
  resp.status(404).json({
    message: "Route not found  !! ",
  });
};

export const errorHandler = (err, req, resp, next) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server error";
  resp.status(status).json({
    message: message,
  });
};
