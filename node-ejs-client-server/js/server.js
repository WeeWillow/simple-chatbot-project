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
  let userMessage = req.body.message;

  userMessage = sanitiseInput(userMessage); //sanitises user input before use

  let botReply = "";
  let error = "";

  // validation of input
  if (!userMessage || userMessage.trim() === "") {
    error = "Du skal skrive en besked!";
    botReply = "Skriv en besked for at chatte!";
  } else if (userMessage.length < 2) {
    error = "Beskeden skal være mindst 2 tegn lang!";
    botReply = "Din besked er for kort. Prøv igen!";
  } else if (userMessage.length >= 500) {
    error = "Beskeden er for lang (max 500 tegn)!";
    botReply = "Din besked er for lang. Prøv at gøre den kortere!";
  } else {
    // regular chat logic after validation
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
      botReply = `Du skrev: "${userMessage}" - prøv at skrive "hej" eller "hjælp"!`;
    }

    if (!error) {
      messages.push({ sender: "Bruger", text: userMessage });
      messages.push({ sender: "Bot", text: botReply });
    }
  }

  res.render("index", { messages, botReply, error });
});

server.listen(4000, () => console.log("Server running at https://localhost:4000"));