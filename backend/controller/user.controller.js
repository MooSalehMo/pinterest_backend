import User from '../models/user.model.js';
import Follow from '../models/follow.model.js';

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


export const registerUser = async(req, res)=> {

    const {name, username, email, password} = req.body;

    if(!username || !email || !password) 
        return res.status(400).json({message: "All fields are required!"})

    const newHashedPassword = await bcrypt.hash(password, 10) ;

    const user = await User.create({
        name: name,
        username: username,
        email: email,
        hashedPassword: newHashedPassword,
    });

    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET)
    
    res.cookie("token", token, {
        httpOnly: true,
        secure: true,      
        sameSite: "none",
        maxAge: 30 * 24 * 60 * 60 * 1000 ,
    })

   

    const {hashedPassword, ...detailsUserWithoutPassword} = user.toObject()
    res.status(201).json(detailsUserWithoutPassword)
}

export const loginUser = async (req, res) => {
    const {password, email} = req.body
    const user = await User.findOne({email})

    if(!email || !password) 
        return res.status(400).json({message: "All fields are required!"})
    if(!user) 
        return res.status(401).json({message: "Invalid email or password"})
    
    const comparePassword = await bcrypt.compare(password, user.hashedPassword)
    if(!comparePassword) 
        return res.status(401).json({message: "Invalid email or password"})

    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET)

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,      
        sameSite: "none",
        maxAge: 30 * 24 * 60 * 60 * 1000 ,
    })

    const {hashedPassword, ...detailsWithoutPassword} =user.toObject()

    res.status(200).json(detailsWithoutPassword) 
}

export const getUser = async (req, res) => {
  const { username } = req.params;

  const user = await User.findOne({ username });

  const { hashedPassword, ...detailsWithoutPassword } = user.toObject();

  const followerCount = await Follow.countDocuments({ following: user._id });
  const followingCount = await Follow.countDocuments({ follower: user._id });

  const token = req.cookies.token;

  if (!token) {
    res.status(200).json({
      ...detailsWithoutPassword,
      followerCount,
      followingCount,
      isFollowing: false,
    });
  } else {
    jwt.verify(token, process.env.JWT_SECRET, async (err, payload) => {
      if (!err) {
        const isExists = await Follow.exists({
          follower: payload.userId,
          following: user._id,
        });

        res.status(200).json({
          ...detailsWithoutPassword,
          followerCount,
          followingCount,
          isFollowing: isExists ? true : false,
        });
      }
    });
  }
};


export const logoutUSer = async(req, res) => {

    res.clearCookie("token");
    res.status(200).json({message: "Logout successful ."})
}

export const followUSer = async(req, res) => {
    const {username} = req.params
    const user = await User.findOne({username})
    
    const isFollowing = await Follow.exists({
        follower: req.userId,
        following: user._id
    })

    if (isFollowing) 
        await Follow.deleteOne({ follower: req.userId, following: user._id })
    else 
        await Follow.create({ follower: req.userId, following: user._id })
    

    return res.status(200).json({message: "Successful"})
}
