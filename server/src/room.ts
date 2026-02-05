import type WebSocket from "ws";
import { v4 as uuidv4 } from "uuid";

export function createRoom(playerA: WebSocket, playerB: WebSocket) {
    const roomId = uuidv4();

    return {
        roomId,
        players: [playerA, playerB],
    };
}
