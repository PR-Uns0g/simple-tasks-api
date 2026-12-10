import express, {type Request, type Response } from 'express';

const healthRouter = express.Router();

healthRouter.get('/', (req: Request, res: Response) => {
    res.json({
        status: "success",
        message: "The server is up and running"
    });
});

export default healthRouter;