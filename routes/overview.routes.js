import Router from 'express';
import {createOverview, getOverview} from "../controllers/overview.controller.js";
const overviewRouter = Router();


overviewRouter.get('/',getOverview);
overviewRouter.post('/',createOverview);


export default overviewRouter;