import { io } from 'socket.io-client';
import { WEBSOCKET_URL } from './app/utils/constants';

// "undefined" means the URL will be computed from the `window.location` object

export const socket = io(WEBSOCKET_URL, {
    transports: ["websocket", "polling"],
    autoConnect: false,
    withCredentials: false,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000
});