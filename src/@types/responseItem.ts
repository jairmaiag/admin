import Message from "./message";

export default interface ResponseItem<T> {
    entity: T | undefined;
    message: Message;
}