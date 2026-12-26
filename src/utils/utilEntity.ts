import ResponseItem from "../@types/responseItem";

export function removeMessageProperty<T>(response: ResponseItem<T>):  ResponseItem<T> { 
    delete (response as {message?: object}).message;
    return response;
}