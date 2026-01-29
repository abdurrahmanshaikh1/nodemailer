import UserModel from "../models/user.model.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cacheInstance from "../services/cache.services.js";
import { sendMail } from "../services/mail.service.js";

export const registerAuthController = async (req , res)=> {
    try {
        let {username , email , mobile , password} = req.body;

        if(!username || !email || !mobile || !password){
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        let hashPass = await bcrypt.hash (password , 10);

        let user = await  UserModel.create({
            username,
            email,
            mobile,
            password: hashPass,

        })

        let token = jwt.sign({id:user._id} , process.env.Jwt_Secret_Key , {
            expiresIn: '1h'
        })

         res.cookie("token" , token ,{
            httpOnly:true,
         })

        


        return res.status(201).json({
            message: "user registered succesfully",
            user,
            token,
        })

        

    } catch (error) {
        return res.status(500).json({
            message: "Error in register controller",
            error,
        })
    }
}

export const loginAuthController = async (req , res)=> {
    try {
      let {email , password} = req.body;
      
      if(!email || !password){
        return res.status(400).json({
            message: "All fields are required"
        })
      }

      let user = await UserModel.findOne({email});
      if(!user){
        return res.status(404).json({
            message: "user not found , please register"
        })
      }

      let comparePass = await bcrypt.compare(password , user.password);
      if(!comparePass){
        return res.status(401).json({
            message: "invalid credentials"
        })
      }

      let token = jwt.sign({id:user._id} , process.env.Jwt_Secret_Key , {
        expiresIn: '1h'
      })

      res.cookie("token" , token , {
        httpOnly: true,
      })

      return res.status(200).json({
        message:"user logged in successfully",
        user,
        token,
      })
    } catch (error) {
        return res.status(500).json({
            message: "Error in login Controller",
            error,
        })
    }
}

export const logoutAuthController = async (req , res)=> {
    try {
        let {user_id} = req.body;

        if(!user_id){
            return res.status(404).json({
                message: "user id not found"
            })
        }

        let user = await UserModel.findById(user_id);
        if(!user){
            return res.status(401).json({
                message: "unauthorized access , user not found"
            })
        }

        let token = req.cookies.token
        
        await cacheInstance.set(token, "blacklisted")

        res.clearCookie('token');

        return res.status(200).json({
            message: "user logged out successfully",
            user,
        })
    } catch (error) {
        return res.status(500).json({
            message: "Error in logout Controller",
            error,
        })
    }
}

export const forgetPasswordController = async (req,res)=> {
    try {
        let {email} = req.body
        console.log(email)

        let existingUser = await UserModel.findOne({email})
        if(!existingUser)
            return res.status(401).json({
        message:"User not found! Unauthorize"
    })

    let rawToken = jwt.sign({id:existingUser._id} , process.env.JWT_RAW_SECRET , {
        expiresIn:'10min'
    })
     
    let resetLink = `http://localhost:3000/api/auth/reset-link/${rawToken}`

    let send = await sendMail(
        existingUser.email,
        "Reset Password",
        resetLink
    )
        
        return res.status(200).json({
            message: 'Reset link shared on you mail'
        })
    } catch (error) {
        console.log('error in sending mail', error)
        return res.status(500).json({
            message:'Internal server'
        })
    }
}

export const resetPasswordController = async (req,res)=>{
    try {
        let {token} = req.params

        if(!token)
            return res.status(400).json({
        message: "token not found"})

        let decode = jwt.verify(token, process.env.JWT_RAW_SECRET)

        return res.render("reset.ejs" , {id:decode.id})
    } catch (error) {
        console.log('error in reset password', error)
        return res.status(500).json({
            message:'Internal server'
        })
    }
}

export const updatePasswordController = async (req,res)=>{
    try {
        let {password} = req.body
        let id = req.params.id

        if(!password || !id)
            return res.status(402).json({
                message:"id or password are required"
            })

            let hashPass = await bcrypt.hash(password , 10)

            let updatedUserPassword = await UserModel.findByIdAndUpdate({
                _id:id
            },
        {
            password:hashPass
        },
    {
        new:true
    })

    return res.status(200).json({
        message:"Password updated",
        user:updatedUserPassword
    })


    } catch (error) {
        console.log('error in update password', error)
        return res.status(500).json({
            message:"error in internal server"
        })
    }
}