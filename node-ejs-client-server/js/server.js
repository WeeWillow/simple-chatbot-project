import express from "express";
import responses from "../responses.js";
import { sanitiseInput } from "../helperFunctions.js";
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
  let userMessage = req.body.message.toLowerCase().trim();
  userMessage = sanitiseInput(userMessage); //sanitises user input before use
  let botReply = "Jeg forstod ikke din besked.";

  if (
    userMessage.includes("hvordan går det") || userMessage.includes("hvordan har du det")
  ) {
    botReply = "Jeg har det fint, tak for at spørge! Hvordan har du det?";
  } else if (userMessage.includes("tak") && userMessage.includes("hjælp")) {
    botReply = "Det var så lidt! Jeg er her for at hjælpe 😊";
  } else if (userMessage.includes("tak")) {
    botReply = "Velbekomme! 😊"
  } else if (
    userMessage.includes("undskyld") || userMessage.includes("beklager")
  ) {
    botReply = "Det er helt i orden, igen problem!";
  } else {
    //loop through all response objects
    responses.forEach(resp => {
      // check if any keywords match user message
      if (resp.keywords.some(keyword => userMessage.includes(keyword))) {
        const randomIndex = Math.floor(Math.random() * resp.answers.length);
        botReply = resp.answers[randomIndex];

        console.log(`Valgte svar ${randomIndex + 1} ud af ${resp.answers.length}`);
      }
    });
  }

  messages.push({ sender: "Bruger", text: req.body.message });
  messages.push({ sender: "Bot", text: botReply });
  // res.render("index", { messages, botReply, error });
  res.redirect("/")
});

server.post("/add-response", (req, res) => {
  const { keyword, answer } = req.body;

  // validate input
  if (!keyword || !answer) {
    
  }
})


server.listen(4000, () => console.log("Server running at https://localhost:4000"));