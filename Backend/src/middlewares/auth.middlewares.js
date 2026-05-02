import jwt from "jsonwebtoken";

export async function identifyUser(req, res, next) {
  const { token } = req.cookies;
  if (!token) {
    return res.status(401).json({
      message: "Token not provided, unauthorized access!",
    });
  }
  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "User is unauthorized!",
    }); //
  }
  req.user = decoded;
  next();
}
