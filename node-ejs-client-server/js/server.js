import express from "express";
import responses from "../responses.js";
import { sanitiseInput, normaliseMessages } from "../helperFunctions.js";
import path from "path";
import { fileURLToPath } from "url";
import { timeStamp } from "console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = express();
const messages = [];

server.set("view engine", "ejs");
// server.use(express.static(path.join(__dirname, "../public")));
server.use(
  express.static('public', {
    maxAge: '5s'
  })
);

server.use(express.urlencoded({ extended: true }));

server.get("/", (req, res) => {
  res.render("index", { messages: normaliseMessages(messages), botReply: "" });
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

  messages.push({
    sender: "Bruger",
    text: req.body.message,
    time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }),
    date: new Date().toLocaleDateString("en-GB"),
    timestamp: new Date()
  });

  messages.push({
    sender: "Bot",
    text: botReply,
    time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }),
    date: new Date().toLocaleDateString("en-GB"),
    timestamp: new Date()
  });
  // res.render("index", { messages, botReply, error });
  res.redirect("/")
});

server.post("/add-response", (req, res) => {
  const { keyword, answer } = req.body;

  // validate input
  if (!keyword || !answer) {
    console.log("Fejl: Keyword eller answer mangler");
    return res.redirect("/?error=missing_fields");
  }

  if (keyword.trim().length === 0 || answer.trim().length === 0) {
    console.log("Fejl: Tomme felter");
    return res.redirect("/?error=empty_fields");
  }

  // sanitise input
  const cleanKeyword = keyword.trim().toLowerCase();
  const cleanAnswer = answer.trim();

  // check if keyword exists
  const existingResponse = responses.find(resp =>
    resp.keywords.some(kw => kw === cleanKeyword)
  );

  if (existingResponse) {
    // add to existing response
    existingResponse.answers.push(cleanAnswer);
    console.log(`Tilføjet nyt svar til eksisterende keyword: ${cleanKeyword}`);
  } else {
    // create new response-object
    responses.push({
      keywords: [cleanKeyword],
      answers: [cleanAnswer]
    });
    console.log(`Oprettet nyt keyword: ${cleanKeyword}`);
  }

  // save user-taught response separately
  if (!global.userLearnedResponses) {
    global.userLearnedResponses = [];
  }
  global.userLearnedResponses.push({
    keyword: cleanKeyword,
    answer: cleanAnswer,
    timestamp: new Date()
  });

  res.redirect("/?success=response_added");
});


server.listen(4000, () => console.log("Server running at https://localhost:4000"));