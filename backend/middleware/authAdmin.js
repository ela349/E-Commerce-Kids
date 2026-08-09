import jwt from "jsonwebtoken";

const authAdmin = async (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized"
      });
    }

    jwt.verify(token, process.env.JWT_SECRET);

    next();

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

export default authAdmin;