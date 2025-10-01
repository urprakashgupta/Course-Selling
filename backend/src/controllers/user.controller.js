import { User } from '../models/user.models.js';
import {
    asyncHandler,
    ApiError,
    ApiResponse
} from '../utils/index.js';


const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) throw new ApiError(409, 'User with email-id already exists', []);

    user = await User.create({
        name,
        email,
        password
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user.toObject();

    return res.status(201).json(
        new ApiResponse(201, userWithoutPassword, "User registered successfully")
    );
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) throw new ApiError(401, 'Invalid email or password', []);

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) throw new ApiError(401, 'Invalid email or password', []);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user.toObject();

    return res.status(200).json(
        new ApiResponse(200, userWithoutPassword, "User logged in successfully")
    );
});

export {
    registerUser,
    loginUser
};


