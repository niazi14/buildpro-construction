// import User from '../models/User.js';
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';

// // Generate JWT
// const generateToken = (id) => {
//     return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
// };

// // Register
// export const register = async (req, res) => {
//     try {
//         const { name, email, password, role } = req.body;
//         if (!name || !email || !password) {
//             return res.status(400).json({ message: 'Please fill all fields' });
//         }

//         const existingUser = await User.findOne({ email });
//         if (existingUser) return res.status(400).json({ message: 'User already exists' });

//         const hashedPassword = await bcrypt.hash(password, 10);

//         const user = await User.create({ name, email, password: hashedPassword, role });
//         res.status(201).json({ 
//             _id: user._id, 
//             name: user.name, 
//             email: user.email, 
//             role: user.role, 
//             token: generateToken(user._id) 
//         });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // Login
// export const login = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         if (!email || !password) return res.status(400).json({ message: 'Please fill all fields' });

//         const user = await User.findOne({ email });
//         if (!user) return res.status(400).json({ message: 'Invalid credentials' });

//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

//         res.status(200).json({ 
//             _id: user._id, 
//             name: user.name, 
//             email: user.email, 
//             role: user.role, 
//             token: generateToken(user._id) 
//         });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Register
export const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: 'Please fill all fields including role' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email, password: hashedPassword, role });
        res.status(201).json({ 
            _id: user._id, 
            name: user.name, 
            email: user.email, 
            role: user.role, 
            token: generateToken(user._id) 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Login with role verification
export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({ message: 'Please fill all fields including role' });
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        // Role check
        if (user.role !== role) {
            return res.status(403).json({ message: `You are not registered as ${role}` });
        }

        res.status(200).json({ 
            _id: user._id, 
            name: user.name, 
            email: user.email, 
            role: user.role, 
            token: generateToken(user._id) 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


