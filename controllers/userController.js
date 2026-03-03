import userModel from '../models/User.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            userName: name,
            email,
            password: hashedPassword,
        })

        res.status(201).json({ message: 'User created successfully!!', User: user })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Failed to register user!!' })
    }
}


export const cookieOptions = {
    httpOnly: true,
    secure: false,       // must be false since localhost isn't HTTPS
    sameSite: "lax",     // allow local cross-origin requests
    maxAge: 7 * 24 * 60 * 60 * 1000,
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await userModel.findOne(
            {
                email
            }
        )
        if (!user) return res.status(400).json({
            message: "Invalid Credentials"
        })
        
        const isEqual = await bcrypt.compare(password, user.password);

        if (!isEqual) return res.status(400).json({
            message: "Invalid Credentials"
        })

        const token = jwt.sign({
            id: user._id,
            email: user.email
        }, process.env.JWTSECRETKEY)

        res
            .cookie("token", token, cookieOptions)
            .status(201).json({ message: ' logged in successfull', token });

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Internal Server Error' });
    }
}