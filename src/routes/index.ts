import { Router, Request, Response } from 'express';
import userRouter from './userRouter';
const route = Router();
const rootRoute = '/api';

route.get('/health', (req: Request, res: Response) => {
    res.json({ message: 'Serviço de administração de usuários rodando' });
});
const apiRoutes = [userRouter];
route.use(rootRoute, apiRoutes);

export default route;