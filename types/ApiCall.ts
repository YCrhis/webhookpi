export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "OPTIONS"
  | "HEAD";

export interface CallsEndpointListI {
  createdAt: string;
  idProjectEndpoint: string;
  method: HttpMethod;
  path: string;
  _id: string;
}

export type ApiCallI = {
  _id: string;
  idUser: string;
  idProjectEndpoint: string;
  method: string;
  path: string;
  headers: Record<string, string>;
  contentType: string;
  body: unknown;
  responseStatus: number;
  responseTime: number;
  createdAt: string;
};
