import net from "net";
import readline from "readline";

const HOST = process.argv[2];
const PORT = Number(process.argv[3]) || 3000;

if (!HOST) {
  console.error("Try using: 'npm run dev:client -- <SERVER_LOCAL_IP> [PORT]'");
  process.exit(1);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const client = new net.Socket();

client.connect(PORT, HOST, () => {
  console.log(`Connected to ${HOST}:${PORT}`);
  rl.question("Enter the current temperature type: ", (typeBC) => {
    client.write(typeBC);
    rl.question("Enter the current temperature value: ", (valueBC) => {
      client.write(valueBC);
      rl.question("Enter the type of temperature to convert: ", (typeAC) => {
        client.write(typeAC);
      });
    });
  });
});

client.on("data", (data) => {
  console.log(`\nServer result: ${data.toString()}`);
  client.destroy();
  rl.close();
});

client.on("close", () => console.log("Connection closed"));
client.on("error", (err) => console.error("Client error:", err.message));
