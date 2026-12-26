import { Router, Request, Response } from 'express';
import userRouter, { path as userPath } from './userRouter';
const route = Router();
const rootRoute = '/api';

route.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Serviço de administração de usuários rodando' });
});
route.use(rootRoute, userRouter);

export default route;