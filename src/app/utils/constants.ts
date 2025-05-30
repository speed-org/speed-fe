export const BASE_URL = "http://127.0.0.1:5000"

export const WEBSOCKET_URL = "ws://127.0.0.1:5000"

export const WEBSOCKET_EVENT = {
    CONNECT: 'connect',
    DISCONNECT: 'disconnect',
    CONNECT_ERROR: 'connect_error',
    ERROR: 'error'
  } as const;


export enum HTTP_HEADER {
    CONTENT_TYPE = "Content-Type"
}

export const APPLICATION_JSON = "application/json"

export enum HTTP_VERB {
    POST = "POST",
    GET = "GET",
    PUT = "PUT"
}