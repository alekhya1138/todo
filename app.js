const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

let todos = [];

// Home page
app.get("/", (req, res) => {
  let list = todos
    .map((todo, index) => `<li>${todo} 
      <a href="/delete/${index}">❌</a></li>`)
    .join("");

  res.send(`
    <html>
    <head>
      <title>TODO App</title>
      <style>
        body { font-family: Arial; text-align: center; }
        .card {
          width: 300px; margin: 50px auto;
          padding: 20px; box-shadow: 0 0 10px gray;
          border-radius: 10px;
        }
        input, button { padding: 8px; margin: 5px; }
      </style>
    </head>
    <body>
      <div class="card">
        <h2>TODO App</h2>
        <form method="POST" action="/add">
          <input type="text" name="task" placeholder="Enter task" required />
          <button>Add</button>
        </form>
        <ul>${list}</ul>
      </div>
    </body>
    </html>
  `);
});

// Add task
app.post("/add", (req, res) => {
  todos.push(req.body.task);
  res.redirect("/");
});

// Delete task
app.get("/delete/:index", (req, res) => {
  const index = req.params.index;
  todos.splice(index, 1);
  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});