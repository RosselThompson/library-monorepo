import { Book } from "./book";

export interface BookListResponse {
    items: Book[];
    page: number;
    size: number;
    itemCount: number;
    pageCount: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
}