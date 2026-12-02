import validator from 'validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from '../model/userModel.js';
 export const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existUser = await userModel.findOne({ email });
        if (existUser) {
            return res.json({success: false, message: "User already exists"});
        }
        if(!name || !email || !password) {
            return res.json({success: false, message: " all the fields are required"});
        }
        if (!validator.isEmail(email)) {
            return res.json({success: false, message: "Please enter a valid email"});
        }
       if(password.length < 6) {
            return res.json({success: false, message: "Password must be at least 6 characters"});
        }

        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = await userModel.create(
            {
                name,
                email,
                password: hashedPassword
            }
        );
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.SECRET_API_KEY,
            { expiresIn: '1h' }
        );
        res.json({success: true, message: "User registered successfully", token});
    } catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
};

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({success: false, message: "invalid credentials"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.json({success: false, message: "invalid credentials"});
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.SECRET_API_KEY,
            { expiresIn: '1h' }
        );
        res.json({success: true, message: "User logged in successfully", user:{id:user._id,email:user.email,role:user.role}, token});
    }catch (error) {
        console.log(error);
        res.status(500).json({success: false, message: error.message});
    }
};

// admin login
export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        const token = jwt.sign(
            { 
                email, role: 'admin' 
            },
            process.env.SECRET_API_KEY,
            { expiresIn: '1h' }
        );
        res.json({ success: true, message: 'Admin logged in successfully', token });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}