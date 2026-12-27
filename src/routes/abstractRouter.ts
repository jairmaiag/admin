import { Router, Request, Response } from 'express';
import ModelBase from "../models/interfaceModel";
import AbstractService from "../services/abstractService";
import { removeMessageProperty } from '../utils/utilEntity';

export default abstract class AbstractRouter<T extends ModelBase, U extends AbstractService<T>> { 
    protected readonly router = Router();
    private path: string;
    private service: U;

    constructor(path: string, service: U) {
        this.path = path;
        this.service = service;
    }
    
    addNewRoute(router: Router): void {
        this.router.use(router);
    }

    configureRoutes(): Router {
        this.router.get(this.path, (req: Request, res: Response) => {
            const limit = parseInt(req.query.limit as string) || 10;
            const current = parseInt(req.query.current as string) || 1;
            const pagination = this.service.getPagination({ limit, current });
            const status = pagination.message.status;
            delete (pagination as {message?: object}).message;
            res.status(status).json(pagination);
        });

        this.router.get(`${this.path}/:id`, (req: Request, res: Response) => {
            const id = parseInt(req.params.id as string);
            const entity = this.service.getOneById(id);
            const status = entity.message.status;
            res.status(status).json(removeMessageProperty(entity));
        });

        this.router.post(this.path, (req: Request, res: Response) => {
            const inputData = req.body as T;
            const entity = this.service.save(inputData);
            const status = entity.message.status;
            res.status(status).json(removeMessageProperty(entity));
        });

        this.router.put(this.path, (req: Request, res: Response) => {
            const inputData = req.body as T;
            const entity = this.service.update(inputData);
            const status = entity.message.status;
            res.status(status).json(removeMessageProperty(entity));
        });

        this.router.delete(`${this.path}/:id`, (req: Request, res: Response) => {
            const id = parseInt(req.params.id as string);
            const entity = this.service.delete(id);
            const status = entity.message.status;
            res.status(status).json(removeMessageProperty(entity));
        });

        return this.router;
    }
}