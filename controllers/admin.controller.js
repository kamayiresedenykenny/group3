export const adminLanding = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Admin API  👍 (ready for implementation)"
  });
};