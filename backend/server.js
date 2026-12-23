const express = require("express");
const cors = require("cors");
const path = require("path");
const { randomUUID } = require("crypto");
const { PutCommand, ScanCommand, DeleteCommand } = require("@aws-sdk/lib-dynamodb");
const { doc, TABLE } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((e) => {
    console.error(e);
    res.status(500).json({ error: e.message });
  });

app.get("/api/notes", wrap(async (req, res) => {
  const { Items } = await doc.send(new ScanCommand({ TableName: TABLE }));
  res.json(Items.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
}));

app.post("/api/notes", wrap(async (req, res) => {
  const text = (req.body.text || "").trim();
  if (!text) return res.status(400).json({ error: "text is required" });
  const item = { id: randomUUID(), text, createdAt: new Date().toISOString() };
  await doc.send(new PutCommand({ TableName: TABLE, Item: item }));
  res.status(201).json(item);
}));

app.delete("/api/notes/:id", wrap(async (req, res) => {
  await doc.send(new DeleteCommand({ TableName: TABLE, Key: { id: req.params.id } }));
  res.status(204).end();
}));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));
