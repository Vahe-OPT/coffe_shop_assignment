export function checkPremium(req, res, next) {
  const price = Number(req.body?.price);
  const authToken = req.get("x-auth-token");
  if (Number.isFinite(price) && price > 10 && !authToken) {
    return res.status(403).json({
      message: "Premium drinks above $10.00 require x-auth-token",
    });
  }
  return next();
}
