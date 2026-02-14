import express from "express";

const app = express();
const PORT = 3000;

const story = [
  "You wake up in a dark forest.",
  "You hear strange noises around you.",
  "A shadow moves behind the trees.",
  "You see a small path ahead.",
  "The wind starts blowing heavily.",
  "You find a mysterious box.",
  "The box starts glowing.",
  "You hear footsteps approaching.",
  "You hide behind a tree.",
  "Someone whispers your name.",
  "You see a light in the distance.",
  "You start walking toward it.",
  "The ground shakes suddenly.",
  "A giant gate appears.",
  "You step inside and everything goes black."
];

app.get("/story", (req, res) => {
  const step = parseInt(req.query.step) || 0;

  if (step >= story.length) {
    return res.send(`
      <h2>The End 🎉</h2>
      <a href="/story?step=0">Restart</a>
    `);
  }

  res.send(`
    <h2>${story[step]}</h2>
    <br/>
    <a href="/story?step=${step + 1}">Enter ➡️</a>
    <br/><br/>
    <a href="/">Leave ❌</a>
  `);
});

app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Text Adventure Game</h1>
    <a href="/story?step=0">Start Story</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});