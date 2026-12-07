export  type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "OPTIONS"
  | "HEAD";

export interface CallsEndpointListI{
    createdAt: string;
    idProjectEndpoint: string;
    method: HttpMethod;
    path: string;
    _id: string;
}