import { Router, Request, Response } from 'express';
import UserService from '../services/userService';
import Usuario from '../models/usuarioModel';
import { removeMessageProperty } from '../utils/utilEntity';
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

router.get(`${path}/:id`, function(req: Request, res: Response) {
    const id = parseInt(req.params.id as string);
    const entity = service.getOneById(id);
    const status = entity.message.status;
    res.status(status).json(removeMessageProperty(entity));
});

router.post(path, function(req: Request, res: Response) {
   const inputData = req.body as Usuario;
   const entity = service.save(inputData);
   const status = entity.message.status;
   res.status(status).json(removeMessageProperty(entity));
});

router.put(path, function(req: Request, res: Response) {
   const inputData = req.body as Usuario;
   const entity = service.update(inputData);
   const status = entity.message.status;
   res.status(status).json(removeMessageProperty(entity));
});

router.delete(`${path}/:id`, function(req: Request, res: Response) {
    const id = parseInt(req.params.id as string);
    const entity = service.delete(id);
    const status = entity.message.status;
    res.status(status).json(removeMessageProperty(entity));
});

export default router;
