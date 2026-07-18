import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

// Middleware Def for forming band name
function bandName(req, res, next){
  console.log(req.body);
  bandName = req.body.street + req.body.pet;
  next();
}

// Middleware Call for Parsing JSON
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware Call for forming band name
app.use(bandName);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
  
  res.send(`<h1>Your band name is:</h1><h2>${bandName}✌️</h2>`);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
