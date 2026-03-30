const express = require("express");
const cors = require("cors");
const phonesdata = require("./phones.json");
const app = express();
const port = 5000;
const phones = phonesdata.phones;

app.use(cors());

app.get("/", (req, res) => {
  res.send("Nobin vai is learning Node.js");
});

app.get("/about", (req, res) => {
  res.send("this is about page");
});

app.get("/phones", (req, res) => {
  res.send(phones);
});
app.get("/phones/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const phone = phones.find((phone) => phone.id === id) || {};
  res.send(phone);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
