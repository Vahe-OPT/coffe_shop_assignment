export function checkAdminPassword(req, res, next) {
  const providedPassword = req.get("x-admin-password");
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (providedPassword && adminPassword && providedPassword === adminPassword) {
    return next();
  }
  return res.status(401).json({ message: "Unauthorized" });
}
