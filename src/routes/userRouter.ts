import { Router, Request, Response } from 'express';
import UserService from '../services/userService';
import Usuario from '../models/usuarioModel';
import AbstractRouter from './abstractRouter';
const path = '/user';
const service  = new UserService();
const route = Router();
route.post(`${path}/resetpassword`, (req: Request, res: Response) => {
    res.json({ message: 'Redefinir senha de usuário' });
});

route.post(`${path}/requestresetpassword`, (req: Request, res: Response) => {
    const email = req.body.email;
    const response = service.requestPasswordReset(email);
    res.json(response);
});


class UserRouter extends AbstractRouter<Usuario, UserService> {
    constructor(path: string, service: UserService) {
        super(path, service);
    }
}
const userRouter = new UserRouter(path, service);

userRouter.addNewRoute(route);
export default userRouter.configureRoutes();
