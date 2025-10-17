import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import {JWT_SECRET, JWT_EXPIRES_IN} from '../config/.env.js';
import User from "../models/User.js";

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication and user management
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                     user:
 *                       $ref: '#/components/schemas/User'
 *       409:
 *         description: User already exists
 *       500:
 *         description: Internal server error
 */
export const register = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const {
            email,
            password,
            firstName = "",
            lastName = "",
            phone = "",
            dateOfBirth = "",
            address = "",
            profileImage = "",
            socialLinks = {}
        } = req.body;

        const existingUser = await User.findOne({email});
        if (existingUser) {
            const error = new Error('User already exists');
            error.statusCode = 409;
            throw error;
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = await User.create([{
            email,
            passwordHash,
            firstName,
            lastName,
            phone,
            dateOfBirth,
            address,
            profileImage,
            socialLinks
        }], {session});

        const token = jwt.sign({userId: newUser[0]._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});

        await session.commitTransaction();
        session.endSession();

        const userObj = newUser[0].toObject();
        delete userObj.passwordHash;

        // Fill missing fields with empty strings
        const fullUser = {
            email: userObj.email || "",
            firstName: userObj.firstName || "",
            lastName: userObj.lastName || "",
            phone: userObj.phone || "",
            dateOfBirth: userObj.dateOfBirth || "",
            address: userObj.address || "",
            role: userObj.role || "user",
            profileImage: userObj.profileImage || "",
            socialLinks: {
                linkedin: (userObj.socialLinks && userObj.socialLinks.linkedin) || "",
                github: (userObj.socialLinks && userObj.socialLinks.github) || "",
                twitter: (userObj.socialLinks && userObj.socialLinks.twitter) || "",
            },
            _id: userObj._id
        };

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: {token, user: fullUser}
        });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
};

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Log in an existing user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: User signed in successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                     user:
 *                       $ref: '#/components/schemas/User'
 *       401:
 *         description: Invalid password
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
export const signIn = async (req, res, next) => {
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            const error = new Error('Invalid password');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign({userId: user._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});

        const userObj = user.toObject();
        delete userObj.passwordHash;

        // Fill missing fields with empty strings
        const fullUser = {
            email: userObj.email || "",
            firstName: userObj.firstName || "",
            lastName: userObj.lastName || "",
            phone: userObj.phone || "",
            dateOfBirth: userObj.dateOfBirth || "",
            address: userObj.address || "",
            role: userObj.role || "user",
            profileImage: userObj.profileImage || "",
            socialLinks: {
                linkedin: (userObj.socialLinks && userObj.socialLinks.linkedin) || "",
                github: (userObj.socialLinks && userObj.socialLinks.github) || "",
                twitter: (userObj.socialLinks && userObj.socialLinks.twitter) || "",
            },
            _id: userObj._id
        };

        res.status(200).json({
            success: true,
            message: 'User signed in successfully',
            data: {token, user: fullUser}
        });

    } catch (error) {
        next(error);
    }
};

/**
 * @swagger
 * /api/auth/signout:
 *   post:
 *     summary: Sign out user
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: User signed out successfully
 *       401:
 *         description: Unauthorized
 */
export const signOut = async (req, res, next) => {
    try {
        // Example logic (client can simply remove token)
        res.status(200).json({
            success: true,
            message: 'User signed out successfully',
        });
    } catch (error) {
        next(error);
    }
};

