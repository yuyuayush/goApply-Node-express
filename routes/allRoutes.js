import Router from 'express';
import authRouter from "./auth.routes.js";
import profileRouter from "./profile.route.js";
import userRouter from "./user.routes.js";
import dashboardRouter from "./dashboard.routes.js";
import authorize from "../middleswares/auth.middleware.js";
import programRoutes from "./program.routes.js";
import deadlineRoutes from "./deadline.routes.js";
import conversationRoutes from "./conversation.routes.js";
import messageRoutes from "./message.routes.js";

const routes = Router();

routes.use("/auth", authRouter);
routes.use("/auth/profile", authorize, profileRouter);
routes.use("/users", userRouter);
routes.use("/dashboard", authorize, dashboardRouter);

routes.use('/deadlines',authorize, deadlineRoutes);

routes.use('/programs', authorize, programRoutes);

routes.use("/conversations", conversationRoutes);
routes.use("/messages", messageRoutes);


export default routes;


