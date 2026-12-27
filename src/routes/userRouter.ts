import UserService from '../services/userService';
import Usuario from '../models/usuarioModel';
import AbstractRouter from './abstractRouter';
const path = '/user';
const service  = new UserService();

class UserRouter extends AbstractRouter<Usuario, UserService> {
    constructor(path: string, service: UserService) {
        super(path, service);
    }
}
export default new UserRouter(path, service).configureRoutes();
