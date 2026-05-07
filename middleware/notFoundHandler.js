export const notFoundHandler = (req, res) => {
  return res.status(404).json({
    success: false,
    error: { message: "Route not found" }
  });
};