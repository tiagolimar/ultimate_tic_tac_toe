import type WebSocket from "ws";

const queue: WebSocket[] = [];

export function addToQueue(socket: WebSocket): void {
    if (!queue.includes(socket)) {
        queue.push(socket);
    }
}

export function removeFromQueue(socket: WebSocket): void {
    const index = queue.indexOf(socket);
    if (index !== -1) {
        queue.splice(index, 1);
    }
}

export function tryMatch(): [WebSocket, WebSocket] | null {
    if (queue.length < 2) {
        return null;
    }

    const playerA = queue.shift();
    const playerB = queue.shift();

    if (!playerA || !playerB) {
        return null;
    }

    return [playerA, playerB];
}
