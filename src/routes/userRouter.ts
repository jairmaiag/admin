import { Router, Request, Response } from 'express';
import UserService from '../services/userService';
const router = Router();

export const path = '/user';

const service  = new UserService();

router.get(path, function(req: Request, res: Response) {
    const limit = parseInt(req.query.limit as string) || 10;
    const current = parseInt(req.query.current as string) || 1;
    const pagination = service.getPagination({ limit, current });
    const status = pagination.message.status;
    delete (pagination as {message?: object}).message;
    res.status(status).json(pagination);
});
export default router;
