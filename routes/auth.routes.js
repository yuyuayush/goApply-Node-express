import {Router} from 'express';
import { register, signIn, signOut} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post('/login',signIn);
authRouter.post('/register',register);
authRouter.post('/logout',signOut);

export default authRouter;