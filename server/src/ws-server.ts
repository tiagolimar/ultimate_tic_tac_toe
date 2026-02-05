import { WebSocketServer } from "ws";
import { addToQueue, removeFromQueue, tryMatch } from "./matchmaking";
import { createRoom } from "./room";

const PORT = 8080;
const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (socket) => {
    console.log("Cliente conectado");
    addToQueue(socket);

    const match = tryMatch();
    if (match) {
        const [playerA, playerB] = match;
        const room = createRoom(playerA, playerB);

        playerA.send(
            JSON.stringify({
                type: "match_found",
                payload: {
                    roomId: room.roomId,
                    yourSymbol: "X",
                },
            }),
        );

        playerB.send(
            JSON.stringify({
                type: "match_found",
                payload: {
                    roomId: room.roomId,
                    yourSymbol: "O",
                },
            }),
        );
    }

    socket.on("close", () => {
        console.log("Cliente desconectado");
        removeFromQueue(socket);
    });
});

console.log(`Servidor WebSocket iniciado na porta ${PORT}`);
