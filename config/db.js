import mongoose from "mongoose";

const connectedDB = async ()=>{
    try {
        
         await mongoose.connect(`${process.env.MONGO_URL}/e-commerce`)
         console.log("DB connected Successfully")

    } catch (error) {
        console.log("DB connected Failed", error.message)
        process.exit(1)
    }
}

export default connectedDB