"use client";

import { useEffect, useState } from "react";
import { socket } from "@/socket";
import { WEBSOCKET_EVENT } from "../utils/constants";


const Home = (props:any) => {
  const [isConnected, setIsConnected] = useState(false);
  const [fooEvents, setFooEvents] = useState<any[]>([]);

  useEffect(() => {
    function onConnect() {
      console.log('Socket connected successfully');
      setIsConnected(true);
    }

    function onDisconnect(reason: string) {
      console.log('Socket disconnected:', reason);
      setIsConnected(false);
    }

    function onConnectError(error: Error) {
      console.error('Connection error:', error);
    }

    function onFooEvent(value: any) {
      console.log('Received foo event:', value);
      setFooEvents(previous => [...previous, value]);
    }

    // Register event handlers
    socket.on(WEBSOCKET_EVENT.CONNECT, onConnect);
    socket.on(WEBSOCKET_EVENT.DISCONNECT, onDisconnect);
    socket.on(WEBSOCKET_EVENT.CONNECT_ERROR, onConnectError);
    socket.on("foo", onFooEvent);

    // Connect to the server
    console.log('Attempting to connect to Socket.IO server...');
    socket.connect();

    // Cleanup on unmount
    return () => {
      console.log('Cleaning up Socket.IO connection...');
      socket.off(WEBSOCKET_EVENT.CONNECT, onConnect);
      socket.off(WEBSOCKET_EVENT.DISCONNECT, onDisconnect);
      socket.off(WEBSOCKET_EVENT.CONNECT_ERROR, onConnectError);
      socket.off("foo", onFooEvent);
      socket.disconnect();
    };
  }, []);

  return (
    <div>
      <p>Connection state: {isConnected ? 'Connected' : 'Disconnected'}</p>
      <p>
        foo events:
        {fooEvents.map((event, index) => (
          <div key={index}>FooEvent registered</div>
        ))}
      </p>
    </div>
  );
};

export default Home;