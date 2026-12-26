import Message from "./message";

export interface PaginationRequest {
    limit: number;
    current: number;
}
export interface PaginationResponse<T> extends PaginationRequest {
    totalItens: number;
    next: number | null;
    previous: number | null;
    totalPages: number;
    itens: T[];
    message: Message;
}
