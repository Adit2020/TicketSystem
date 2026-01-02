// allowedRoles is an array, e.g., ["agent", "admin"]
const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ message: "Not authenticated" });
      }
  
      if (!allowedRoles.includes(req.user.role)) {
        return res
          .status(403)
          .json({ message: "Access denied: insufficient permissions" });
      }
  
      next();
    };
  };
  
  module.exports = roleMiddleware;
  