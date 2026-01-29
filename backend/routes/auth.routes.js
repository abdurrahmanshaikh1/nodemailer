import express from "express";
import { registerAuthController , loginAuthController, logoutAuthController, forgetPasswordController, resetPasswordController, updatePasswordController } from "../controller/auth.controller.js";
import { authMiddleWare } from "../middleware/auth.Middleware.js";

const router = express.Router();

router.post('/register', registerAuthController)
router.post('/login', loginAuthController)
router.post('/logout' , logoutAuthController)

router.post('/forget-password', forgetPasswordController)

router.get('/reset-link/:token' , resetPasswordController)

router.post('/update-password/:id',updatePasswordController )

router.get('/current-user' , authMiddleWare , (req , res)=> {
   return res.status(200).json({
        message: "current user fetched",
        user:req.user
    })
} )


export default router;

