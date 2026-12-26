import { PaginationRequest, PaginationResponse } from "../@types/pagination";
import StatusCodeEnum from "../@types/statusCodeEnum";

export default abstract class AbstractService<T> {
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

}