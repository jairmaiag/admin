import ModelBase from "./interfaceModel";

export default interface Usuario extends ModelBase {
    nome: string;
    email: string;
    senha?: string;
}