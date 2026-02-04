import { WebSocketServer } from "ws";

const PORT = 8080;
const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (socket) => {
  console.log("Cliente conectado");

  socket.on("close", () => {
    console.log("Cliente desconectado");
  });
});

console.log(`Servidor WebSocket iniciado na porta ${PORT}`);
