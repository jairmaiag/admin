import { PaginationRequest, PaginationResponse } from "../@types/pagination";
import StatusCodeEnum from "../@types/statusCodeEnum";
import Usuario from "../models/usuarioModel";
import AbstractService from "./abstractService";


export default class UserService extends AbstractService<Usuario> {
    constructor() {
        super([
            { id: 1, nome: 'John Doe', email: 'john.doe@example.com' },
            { id: 2, nome: 'Jane Smith', email: 'jane.smith@example.com' },
            { id: 3, nome: 'Bob Johnson', email: 'bob.johnson@example.com' },
            { id: 4, nome: 'Alice Brown', email: 'alice.brown@example.com' },
            { id: 5, nome: 'Bob Johnson', email: 'bob.johnson@example.com' }
        ]);
    }
    
    // public getUserById(id: number): Usuario | undefined {
    //     return this.users.find(user => user.id === id);
    // }
}