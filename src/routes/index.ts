import { Router, Request, Response } from 'express';
const route = Router();
route.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Serviço de administração de usuários rodando' });
});

export default route;