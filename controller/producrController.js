import Product from "../model/product.js";

export const addProduct = async (req,res)=>{
    try {
        
        const {title,description,price} = req.body

        const product = new Product({
            title,
            description,
            price,
            image:req.file.filename
        })
        const saveProduct = await product.save()
        if(saveProduct){
            res.status(201).json({success:true, message:"product created Succcessfully", saveProduct})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:error.message})
    }
}

export const getAllProduct = async (req,res)=>{
    try { 
        const products = await Product.find()
        if(!products){
            res.json({success:false,message:"No product found"})
        }
        res.json(products)
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:error.message})
    }
}

export const deleteProduct = async (req,res)=>{
    try {
        const product = await Product.findByIdAndDelete(req.params.id)
        if(!product){
            return res.status(404).json({success:false,message:"Product not found"})
        }
        return res.status(200).json({success:true,message:"Product deleted successfully"})
    }catch (error) {
        console.log(error)
        const status = error.name === "CastError" ? 400 : 500
        return res.status(status).json({success:false,message:error.message})
    }
}