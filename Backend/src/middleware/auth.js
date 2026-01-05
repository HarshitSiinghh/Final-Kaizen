import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Token missing"
    });
  }

  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Invalid authorization format"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "mySecretKey"
    );

    // Attach only what exists in token
    req.user = {
      user_id: decoded.user_id,
      member_id: decoded.member_id,
      role: decoded.role,
      name: decoded.name,     // exists if added to JWT
      email: decoded.email    // exists if added to JWT
    };

    next();

  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};
