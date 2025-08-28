import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const responses =[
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

server.get("/", (req, res) => {
  res.render("index", { messages, botReply: "" });
})

server.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  let botReply = "";

  if (!userMessage || userMessage.trim() === "") {
    botReply = "Skriv en besked for at chatte!";
  } else {
    const lowerMessage = userMessage.toLowerCase();
    let foundResponse = false;

    for (let response of responses) {
      for (let keyword of response.keywords) {
        if (lowerMessage.includes(keyword)) {
          const randomIndex = Math.floor(
            Math.random() * response.answers.length
          );
          botReply = response.answers[randomIndex];
          foundResponse = true;
          break;
        }
      }
      if (foundResponse) break;
    }

    if (!foundResponse) {
      botReply = `Du skrev: "${userMessage}". Prøv at skrive "hej" eller "hjælp"!`;
    }

    messages.push({ sender: "Bruger", text: userMessage });
    messages.push({ sender: "Bot", text: botReply });
  }

  res.render("index", { messages, botReply });
});

server.listen(4000, () => console.log("Server running at https://localhost:4000"));