import {Router} from 'express';
import {getUser, getUsers} from "../controllers/user.controller.js";
import authorize from "../middleswares/auth.middleware.js";

const userRouter = new Router();

userRouter.get('/', getUsers);

userRouter.get("/:id",authorize,getUser);



export default userRouter;