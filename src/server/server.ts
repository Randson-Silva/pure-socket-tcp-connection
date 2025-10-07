import net from "net";
import { convertTemperature, stringToTemperatureUnit, TemperatureUnit } from "../utils/converter";

const PORT = 3000;
const HOST = "0.0.0.0"; // listen from all interfaces, any client in the local network
// ? if necessary, change to real local ip (see in ipconfig)
// const HOST = "192.168.0.1"; // listen from my pc only, just listen to connections on this specific interface

const server = net.createServer((socket) => {
  console.log(`Client connected: ${socket.remoteAddress}:${socket.remotePort}`);

  let typeBC: TemperatureUnit | null = null;
  let valueBC: number | null = null;
  let typeAC: TemperatureUnit | null = null;

  socket.on("data", (data) => {
    const msg = data.toString().trim();
    console.log("Received:", msg);

    if (!typeBC) {
        typeBC = stringToTemperatureUnit(msg.toUpperCase());
        
        if (!typeBC) {
            socket.write("Error: invalid temperature unit");
            socket.destroy();
            return;
        }
    } else if (valueBC === null) {
        valueBC = parseFloat(msg);
        
        if (isNaN(valueBC)) {
            socket.write("Error: value is not a number");
            socket.destroy();
            return;
        }
    } else if (!typeAC) {
        typeAC = stringToTemperatureUnit(msg.toUpperCase());
        
        if (!typeAC) {
            socket.write("Error: invalid temperature unit");
            socket.destroy();
            return;
        }

      const valueAC = convertTemperature(valueBC, typeBC, typeAC).toFixed(2);
      socket.write(`${valueAC} ${typeAC !== 'K' ? `°${typeAC}` : typeAC}`);
      socket.destroy();
    }
  });

  socket.on("close", () => console.log("Client disconnected"));
  socket.on("error", (err) => console.error("Socket error:", err));
});

server.listen(PORT, HOST, () => {
  console.log(`TCP server listening on ${HOST}:${PORT}`);
});
