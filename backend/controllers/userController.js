import userModel from '../models/userSchema.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


const register = async (req, res) => {
    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(401).json({ success: false, message: "All fields required" });
        }

        const avatarDP = req.file?.path;
        if (!avatarDP) {
            return res.status(400).json({ success: false, message: "Avatar is required" });
        }

        const exitingUser = await userModel.findOne({ email });
        if (exitingUser) {
            return res.status(401).json({ success: false, message: "User Already Exits" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            username,
            email,
            password: hashPassword,
            avatar: avatarDP
        });

        await newUser.save();

        const token = jwt.sign({ id: newUser._id, email: newUser.email, name: newUser.username }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: false,
            secure: false,
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        const userResponse = {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            avatar: newUser.avatar
        };

        res.status(201).json({ success: true, message: "User register successfully", user: userResponse, token: token });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });

    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(401).json({ success: false, message: "All fields required" });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: "Internal Server Error" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id, email: user.email, name: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: false,
            secure: false,
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        const userResponse = {
            id: user._id,
            username: user.username,
            email: user.email,
            avatar: user.avatar
        };

        res.status(200).json({ success: true, message: "Login successful", user: userResponse, token: token });


    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const me = async (req, res) =>{
    try {
        const user = await userModel.findById(req.user).select('-password');
        if(!user){
            return res.status(404).json({success: false, message: "User not found"});
        }

        res.status(200).json({
            success: true,
            currentUser: user
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export { register, login, me };