import express from "express";
const server = express();
const names = [];

server.set("view engine", "ejs");

server.use(express.urlencoded({ extended: true }));

server.get("/", (req, res) => {
  res.render("index", { name: "", age: "", error: "", names });
});

server.post("/submit", (req, res) => {
  const name = req.body.name;
  const age = req.body.age;
  let error = "";
  if (!name || name.trim() === "") {
    error = "Du skal indtaste et navn!";
  } else {
    names.push(name);
  }
  res.render("index", { name, age, error, names })
});

server.listen(3000, () => console.log("Server running at https://localhost:3000"));