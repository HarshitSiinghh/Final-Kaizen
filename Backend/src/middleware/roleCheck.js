export const isAdmin = (req, res, next) => {
  // req.user.role is set during login/token verification
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Forbidden: Admin access only"
    });
  }
};