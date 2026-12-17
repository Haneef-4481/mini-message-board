import express from "express";

const app = express();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date().toDateString(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date().toDateString(),
  },
];

app.set("view engine", "ejs");
app.use(express.static("./assets"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("home", { messages });
});

app.get("/new", (req, res) => {
  res.render("new");
});

app.post("/new", (req, res) => {
  messages.push({
    user: req.body.user,
    text: req.body.text,
    added: new Date().toDateString(),
  });
  res.redirect("/");
});

app.get("/profile/:user", (req, res) => {
  res.render("message", {
    message: messages.find((message) => message.user === req.params.user),
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT);
