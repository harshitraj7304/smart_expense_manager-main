import bcrypt from "bcrypt";
import User from "../models/users.js";

//get all users-- list users
export const listUser = async (req, resp) => {
  //list users

  const users = await User.find();
  resp.status(200).json(users);
};

//get single user
export const getUser = async (req, resp) => {
  const { userId } = req.params;

  const user = await User.findOne({
    _id: userId,
  });

  resp.status(200).json(user);
};

//create user
export const createUser = async (req, resp) => {
  const { username, email, password, age, gender } = req.body;

  //apne password ko hash kar lenge:

  // const salt = await bcrypt.genSalt(15);
  // const hashedPassword = await bcrypt.hash(password, salt);

  try {
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      const property = existingUser.email === email ? "email" : "username";
      return resp.status(400).json([
        {
          property,
          errorValue: `${property} is already registered`,
        },
      ]);
    }

    const user = await User.create({
      username,
      email,
      password,
      age,
      gender,
    });
    const userResponse = user.toObject();
    delete userResponse.password;

    resp.status(201).json(userResponse);
  } catch (e) {
    console.log(e);

    if (e.errors) {
      const errs = Object.values(e.errors).map((ob) => {
        return {
          property: ob.properties.path,
          errorValue: ob.message,
        };
      });

      return resp.status(400).json(errs);
    }

    resp.status(500).json({
      message: "Unable to create user",
    });
  }
};

//update
export const updateUser = (req, resp) => {};

//delete user
export const deleteUser = (req, resp) => {};
