import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
var bandName = "";

// Custom Middleware
// function bandNameGenerator(req, res, next) {
//   bandName = req.body["street"] + req.body["pet"];
//   next();
// }

app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("combined"));
//app.use(bandNameGenerator); // Using the custom middleware

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
  var petName = req.body.pet;
  var streetName = req.body.street;
  // res.send(`<h1>Your band name is: </h1>
  //   <h2>${bandName} ✌️</h2>`);
  res.send(`<h1>Your band name is: </h1>
    <h2>${streetName}${petName} ✌️</h2>`);
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
