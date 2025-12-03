export interface DataResponse<T> {
    isSuccess: true;
    data: T;
}

export interface PageResponse<T> {
    isSuccess?: boolean;
    count?: number;
    items?: T[];
    pageSize?: number;
    pageNo?: number;
    totalRecords?: number;
}