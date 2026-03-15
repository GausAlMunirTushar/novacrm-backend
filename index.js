import express from "express";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello, World!",
    data: {
      name: "Nova CRM",
    },
  });
});

app.get("/users", (req, res) => {
  res.json({
    message: "List of users",
    data: [
      { id: 1, name: "John Doe" },
      { id: 2, name: "Jane Smith" },
    ],
  });
});

app.post("/users", (req, res) => {
  res.json({
    message: "User created successfully",
    data: { id: 3, name: "New User" },
  });
});

app.get("/products", (req, res) => {
  res.json({
    message: "List of products",
    data: [
      { id: 1, name: "Product A", price: 10.99 },
      { id: 2, name: "Product B", price: 19.99 },
    ],
  });
});

app.get("/blogs", (req, res) => {
  res.json({
    message: "List of blogs",
    data: [
      { id: 1, title: "Blog Post 1", content: "This is the first blog post." },
      { id: 2, title: "Blog Post 2", content: "This is the second blog post." },
    ],
  });
});

app.get("/comments", (req, res) => {
  res.json({
    message: "List of comments",
    data: [
      { id: 1, content: "This is the first comment." },
      { id: 2, content: "This is the second comment." },
    ],
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
