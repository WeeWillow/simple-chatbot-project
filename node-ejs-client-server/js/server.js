import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const responses = [
  {
    keywords: ["hej", "hello", "hi"],
    answers: ["Hej med dig!", "Hello there!", "Hej! Hvordan går det?"]
  },
  {
    keywords: ["hvordan går det", "hvordan har du det"],
    answers: ["Jeg har det fint, tak!", "Det går godt med mig!"]
  },
  {
    keywords: ["farvel", "bye", "ses"],
    answers: ["Farvel!", "Vi ses!", "Tak for snakken!"]
  },
  {
    keywords: ["hjælp", "help"],
    answers: ["Jeg kan hjælpe dig med at chatte!", "Spørg mig om hvad som helst!"]
  },
  {
    keywords: ["pink", "hvad synes du om pink", "yndlingsfarve"],
    answers: ["Pink er sgu' den værste farve på jorden!", "Ej skal vi ikke snakke om noget bedre...", "Jeg elsker stort set alle farver - bortset fra pink"]
  },
];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = express();
const messages = [];

server.set("view engine", "ejs");
server.use(express.static(path.join(__dirname, "../public")));
server.use(express.urlencoded({ extended: true }));

function sanitiseInput(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/[<>'"]/g, "")
    .replace(/script/gi, "")
    .slice(0, 500)
    .trim();
}

server.get("/", (req, res) => {
  res.render("index", { messages, botReply: "" });
})

server.post("/chat", (req, res) => {
  const userMessage = req.body.message.toLowerCase().trim();
  userMessage = sanitiseInput(userMessage); //sanitises user input before use
  let botReply = "Jeg forstod ikke din besked. Prøv at spørge på en anden måde.";


  //loop through all response objects
  responses.forEach(resp => {
    // check if any keywords match user message
    if (resp.keywords.some(keyword => userMessage.includes(keyword))) {
      botReply = resp.answers[0];
    }
  });
  res.render("index", { messages, botReply, error });
});


server.listen(4000, () => console.log("Server running at https://localhost:4000"));