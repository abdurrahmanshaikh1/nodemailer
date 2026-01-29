import UserModel from "../models/user.model.js";
import { ProductModel } from "../models/product.model.js";
import { uploadToImageKit } from "../services/storage.services.js";




export const createproductController = async (req , res)=> {
    try {
         let {productName,
              description,
              currency,
              amount,
              category,
              sizes,
              images,
              colors
         } = req.body;

        
        // multer
         if(!req.files)
            return res.status(404).json({
        message: "Images are required"})

        let imageUrls = await Promise.all(req.files.map(async (elem)=> {
            return await uploadToImageKit(elem.buffer , elem.originalname)
        })
    )



      

        if(!productName || !description || !currency || !amount || !category || !sizes || !images || !colors){
            return res.status(401).json({
                message: "all fields are required"
            })
        }

        let newProduct = await ProductModel.create({
              productName,
              description,
              price: {
                  currency,
                  amount,
                },
              category,
              sizes,
              images:imageUrls.map((elem)=> elem.url),
              colors,
              user_id: req.user._id
        })

        if(!newProduct){
            return res.status(400).json({
                message: "Something went wrong",
                error,
            })
        }
        
        let currentlyLogUser = await UserModel.findById(req.user._id)

        currentlyLogUser.products.push(newProduct._id)
        await currentlyLogUser.save();

        return res.status(200).json({
            message: "Product created",
            product:newProduct,
        })


    } catch (error) {
        console.error("PRODUCT ERROR =>", error);
        return res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
}


export const getAllProducts = async (req , res)=> {
    try {
        let cat = req.query.category;
        let allProducts = await ProductModel.find({
            category:cat
        })

        return res.status(200).json({
            message: "Get All products are fetched",
            products: allProducts,
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
}



export const getSingleProductsDetails = async (req , res)=> {
    try {
        let product_id = req.params.product_id

        if(!product_id){
            return res.status(404).json({
                message: "Id not found"
            })
        }

        let product = await ProductModel.findById(product_id)
        if(!product){
            return res.status(404).json({
                message: "product not found"
            })
        }

        return res.status(200).json({
            message: "product fetched",
            product,
        })
    } catch (error) {
        return res.status(500).json({
            message : "error in getting singleProduct controller",
            error,
        })
    }
}

export const updateProductController = async (req , res)=> {
    try {
        let product_id = req.params.product_id
        if(!product_id){
            return res.status(404).json({
                message: "Id not found",
            })
        }

        let {productName,
              description,
              currency,
              amount,
              category,
              sizes,
              images,
              colors
         } = req.body;

      

        if(!productName || !description || !currency || !amount || !category || !sizes || !images || !colors){
            return res.status(401).json({
                message: "all fields are required"
            })
        }

        let updateProduct = await ProductModel.findByIdAndUpdate(product_id ,
            {
                productName,
              description,
              price: {
                  currency,
                  amount,
                },
              category,
              sizes,
              images,
              colors
        }, {
            new: true,
        });

        if(!updateProduct){
            return res.status(400).json({
                message: "something went wrong",
            })
        }

        return res.status(200).json({
            message: "Product successfully updated",
            product: updateProduct,
        })

    } catch (error) {
        return res.status(500).json({
            message:"error in updateProduct Controller",
            error,
        })
    }
}

export const deleteProductController = async (req , res)=> {
    try {
       let product_id = req.params.product_id
       if(!product_id){
        return res.status(404).json({
            message: "id not found"
        })
       } 

       let deleteProduct = await ProductModel.findByIdAndDelete(product_id)
       if(!deleteProduct){
        return res.status(404).json({
            message: "product not found"
        })
       }

       return res.status(200).json({
        message:"Product deleted successfully"
       })
    } catch (error) {
        return res.status(500).json({
            message: "error in deleteProduct Controller"
        })
    }
}

