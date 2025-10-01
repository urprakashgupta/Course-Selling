import z from 'zod';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

// Schemas

const registerSchema = z.object({
    name: z.string({ required_error: 'Name is required' })
        .trim()
        .min(3, 'Must be 3 or more characters long')
        .max(255, 'Must be 255 or fewer characters long'),
    email: z.string({ required_error: 'Email is required' })
        .email('Invalid email address'),
    password: z.string({ required_error: 'Password is required' })
        .min(6, 'Must be 6 or more characters long')
        .regex(passwordRegex, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
    confirmPassword: z.string({ required_error: 'Confirm Password is required' }),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],

});


//login schema
const loginSchema = z.object({
    email: z.string({ required_error: 'Email is required' }).email('Please enter a valid email address'),
    password: z.string({ required_error: 'Password is required' }),
});


// Middlewares Wrappers

const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({ errors: result.error.format() });
    }
    req.body = result.data; // validated data and sanitized
    next();
};


export const validateRegister = validate(registerSchema);
export const validateLogin = validate(loginSchema);