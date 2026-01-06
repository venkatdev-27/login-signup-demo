const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ======================
   SIGNUP
====================== */
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const trimmedName = name?.trim();
    const trimmedEmail = email?.trim();
    const trimmedPassword = password?.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPassword) {      //all fileds required
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email: trimmedEmail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(trimmedPassword, 10);

    await User.create({      //saving
      name: trimmedName,
      email: trimmedEmail,    
      password: hashedPassword,
    });

    res.status(201).json({ message: "Signup successful" });     

  } catch (error) {
    console.error("SIGNUP ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================
   LOGIN
====================== */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const trimmedEmail = email?.trim();
    const trimmedPassword = password?.trim();

    if (!trimmedEmail || !trimmedPassword) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email: trimmedEmail });
    if (!user) {
      return res.status(400).json({ message: "user does not exist" });
    }

    const isMatch = await bcrypt.compare(trimmedPassword, user.password);   //comparing hashed password and user entering password
    if (!isMatch) {
      return res.status(400).json({ message: "password is incorrect" });
    }

    if (!process.env.JWT_SECRET) {     //above password match generate a jwt token for rmail and password x
      return res.status(500).json({ message: "JWT secret not configured" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({  token,
  user: {
        id: user._id,
        name: user.name,
        email: user.email,    //sending frontend
      },
    });

  } catch (error) {
    console.error("LOGIN ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================
   GET PROFILE
====================== */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");  //fetch user from DB 

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
  
    res.status(200).json(user);  //sent user data to frontend

  } catch (error) {
    console.error("GET PROFILE ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};
