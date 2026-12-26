import Message from "./message";

export default interface ResponseItem<T> {
    item: T | undefined;
    message: Message;
}