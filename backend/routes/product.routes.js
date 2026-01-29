import express from "express";
import { authMiddleWare } from "../middleware/auth.Middleware.js";
import { createproductController, deleteProductController, getAllProducts, getSingleProductsDetails, updateProductController } from "../controller/product.controller.js";
import { upload } from "../services/multer.js";

const router = express.Router();

router.post('/create', authMiddleWare , upload.array('images' , 5) , createproductController)
router.get('/' , getAllProducts)

router.get('/:product_id' , getSingleProductsDetails)
router.put('/update/:product_id' , updateProductController)
router.delete('/delete/:product_id', deleteProductController)

export default router;