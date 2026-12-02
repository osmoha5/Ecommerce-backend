import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required:[true, "name is required"],
        trim: true,
    },
    email: {
        type: String,
        required:[true, "email is required"],
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required:[true, "password is required"],
    },
    role: {
        type: String,
        enum:["user","admin"],
        default:"user"
    }
},{minimize:false,})
const UserModel = mongoose.models.User || mongoose.model("User", UserSchema)
export default UserModel;
