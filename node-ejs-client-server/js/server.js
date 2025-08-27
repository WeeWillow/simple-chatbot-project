import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = express();
const messages = [];

server.set("view engine", "ejs");
server.use(express.static(path.join(__dirname, "../public")));
server.use(express.urlencoded({ extended: true }));

server.get("/", (req, res) => {
  res.render("index", { messages, botReply: "" });
})

server.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  let botReply = "";

  if (!userMessage || userMessage.trim() === "") {
    botReply = "Skriv en besked for at chatte!";
  } else {
    botReply = `Det var noget meget klogt du sagde. Hvis jeg husker ret, var det noget i retningen af "${userMessage}"`;

    messages.push({ sender: "Bruger", text: userMessage });
    messages.push({ sender: "Bot", text: botReply });
  }

  res.render("index", { messages, botReply });
});

server.listen(4000, () => console.log("Server running at https://localhost:4000"));