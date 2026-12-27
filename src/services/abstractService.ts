import { PaginationRequest, PaginationResponse } from "../@types/pagination";
import ResponseItem from "../@types/responseItem";
import StatusCodeEnum from "../@types/statusCodeEnum";
import ModelBase from "../models/interfaceModel";

export default abstract class AbstractService<T extends ModelBase> {
    protected data: T[] = [];

    constructor(data: T[]) {
        this.data = data;
    }

    public getPagination(request: PaginationRequest): PaginationResponse<T> {
        const { limit, current } = request;
        const itens = this.data.slice((current - 1) * limit, current * limit);
        const totalItens = this.data.length;
        const totalPages = Math.ceil(totalItens / limit);
        const currentPage = current > totalPages ? totalPages : current;
        const message = { status: itens.length > 0 ? StatusCodeEnum.OK : StatusCodeEnum.NO_CONTENT, message: "Ok" };
        return {
            current: currentPage,
            limit,
            totalItens,
            previous: current > 1 ? current-1 : null,
            next: currentPage < totalPages ? currentPage+1 : null,
            totalPages,
            itens,
            message
        };
    }

    public getOneById(id: number): ResponseItem<T> {
        const entity = this.data.find((entity: T) => entity.id === id);
        const message = { status: entity ? StatusCodeEnum.OK : StatusCodeEnum.NO_CONTENT, message: "Ok" };
        return { entity, message };
    }

    public save(entity: T): ResponseItem<T> {
        entity.id = this.data.length > 0 ? Math.max(...this.data.map((existingItem: T) => existingItem.id)) + 1 : 1;
        this.data.push(entity);
        const message = { status: StatusCodeEnum.CREATED, message: "Ok" };
        return { entity, message };
    }
    
    public update(entity: T): ResponseItem<T> {
        const existingItemIndex = this.data.findIndex((existingItem: T) => existingItem.id === entity.id);
        let status = StatusCodeEnum.NO_CONTENT;
        if (existingItemIndex !== -1) {
            this.data[existingItemIndex] = entity;
            status = StatusCodeEnum.OK;
        }
        const message = { status, message: "Ok" };
        return { entity, message };
    }
 
    public delete(id: number): ResponseItem<T> {
        const existingItemIndex = this.data.findIndex((existingItem: T) => existingItem.id === id);
        let status = StatusCodeEnum.NO_CONTENT;
        let entity: T | undefined = undefined;
        if (existingItemIndex !== -1) {
            entity = this.data[existingItemIndex];
            this.data.splice(existingItemIndex, 1);
            status = StatusCodeEnum.OK;
        }
        const message = { status, message: "Ok" };
        return { entity, message };
    }
}