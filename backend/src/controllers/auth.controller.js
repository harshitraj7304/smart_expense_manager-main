import User from "../models/users.js";
import bcrypt from "bcrypt";
import { createToken } from "../utils/jwtUtil.js";

export const loginUser = async (req, resp) => {
  const { email, password } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();

  //check the email and password
  if (!normalizedEmail || !password) {
    return resp.status(403).json({
      message: "Invalid Credentials !!",
    });
  }

  ///user fetch jiski emailhai:

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    return resp.status(403).json({
      message: "Invalid Username or Password !",
    });
  }

  // match the passwords
  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return resp.status(403).json({
      message: "Invalid Username or Password !!",
    });
  }

  // token____

  //we have to create token
  const accessToken = createToken(user);
  const userResponse = user.toObject();
  delete userResponse.password;

  resp.json({
    accessToken,
    user: userResponse,
  });
};
