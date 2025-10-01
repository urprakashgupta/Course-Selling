import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/user.controller.js';
import { validateRegister, validateLogin } from '../validators/user.validators.js';

const router = Router();

// POST /api/users/register
router.post('/register', validateRegister, registerUser);

// POST /api/users/login
router.post('/login', validateLogin, loginUser);

export default router;