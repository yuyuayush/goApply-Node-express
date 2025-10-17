import Router from 'express';
import overviewRouter from "./overview.routes.js";
import universityRoutes from "./university.routes.js";
import applicationRouter from "./application.routes.js";
import deadlineRoutes from "./deadline.routes.js";
import documentRoutes from "./document.routes.js";

const dashboardRouter = Router();

dashboardRouter.use('/applications', applicationRouter)

dashboardRouter.use("/overview", overviewRouter);

dashboardRouter.use('/university', universityRoutes);

dashboardRouter.use('/documents', documentRoutes);

export default dashboardRouter;