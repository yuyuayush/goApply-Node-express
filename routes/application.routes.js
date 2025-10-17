import Router from 'express'
import {
    createApplication, createMultipleApplication, deleteApplication,
    getApplication,
    getApplications,
    updateApplication
} from "../controllers/dashboard.controller.js";


const applicationRouter = Router();

applicationRouter.get('/',getApplications);
applicationRouter.get('/:id',getApplication);
applicationRouter.post('/',createApplication);
applicationRouter.post('/bootstrap',createMultipleApplication);
applicationRouter.delete('/:id',deleteApplication);
applicationRouter.put('/:id',updateApplication);

export default applicationRouter;