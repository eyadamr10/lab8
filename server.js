const express = require("express");
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "3ntar w 3abla", author: "3antar", year: 1967, available: true },
  { id: 2, title: "el7alazon", author: "morgan", year: 2006, available: true }
];


let nextId = 3;

app.get("/books", (req, res) => {
  res.send(books);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      return res.send(books[i]);
    }
  }

  res.status(404).send("Book not found");
});

app.post("/books", (req, res) => {
  if (!req.body || !req.body.title || !req.body.author) {
    return res.status(400).send("Title and author are required");
  }

  const newBook = {
    id: nextId,
    title: req.body.title,
    author: req.body.author,
    year: req.body.year,
    available: true
  };

  nextId = nextId + 1;
  books.push(newBook);

  res.status(201).send(newBook);
});

app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  let newBooks = [];
  let found = false;

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      found = true;
    } else {
      newBooks.push(books[i]);
    }
  }

  if (!found) {
    return res.status(404).send("Book not found");
  }

  books = newBooks;
  res.send("Book deleted");
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
