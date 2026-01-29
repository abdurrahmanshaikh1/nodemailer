import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";
import cacheInstance from "../services/cache.services.js";

export const authMiddleWare = async (req , res , next)=> {
    try {
        let token = req.cookies.token;

        if(!token){
            return res.status(401).json({
                message: "Unauthorized access , token not found"

            })
        }

        let isBlacklisted = await cacheInstance.get(token)

        if(isBlacklisted){
            return res.status(401).json({
                message: "Token is blacklisted ,unauthorized access"
            })
        }

        let decode = jwt.verify(token , process.env.Jwt_Secret_Key)
        if(!decode){
            return res.status(401).json({
                message: "invalid token !unauthorized "
            })
        }

        let user = await UserModel.findById(decode.id)
        if(!user){
            return res.status(404).json({
                message: "user not found"
            })
        }

        req.user = user;
        next()

         
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error in product middleware",
            error,
        })
    }
}