import { io, Socket } from "socket.io-client";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:5001";

export type ChatPayload = {
  senderId: string;
  receiverId: string;
  message: string;
};

export function createChatSocket(userId: number | string): Socket {
  return io(SOCKET_URL, {
    transports: ["websocket"],
    query: {
      userId: String(userId),
    },
  });
}
