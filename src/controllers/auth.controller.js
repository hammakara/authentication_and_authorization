import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";


// register user
export const register = async (req,res) => {
    try {
        const {username,email,password,role} = req.body;
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message:"User already exists"});
        }
        const user = await User.create({username,email,password,role});
        res.status(201).json({
            _id:user._id,
            username:user.username,
            email:user.email,
            role:user.role,
            token:generateToken(res,user._id)
        })
    } catch (error) {
        res.status(500).json({message:error.message});
        console.log(error);
    }
}