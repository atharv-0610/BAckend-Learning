import express from "express";

// Create our backend application.
const app = express();

// First route: an easy way to check that the server is running.
app.use(express.static("dist"));

// Second route: send an array of jokes to the frontend.
app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "The missing semicolon",
      content: "I spent an hour looking for a bug. It was one character tall."
    },
    {
      id: 2,
      title: "The honest progress bar",
      content: "My progress bar reached 99% and asked for a tea break."
    },
    {
      id: 3,
      title: "The password hint",
      content: "My password hint says: ask the version of me from yesterday."
    },
    {
      id: 4,
      title: "The quiet server",
      content: "I asked my server how it felt. It replied with no content."
    },
    {
      id: 5,
      title: "The successful demo",
      content: "The app worked during my demo. Now I have to find out why."
    }
  ];

  // Express converts this array into a JSON response.
  res.json(jokes);
});

// Use the port supplied by the host, or 3000 on our laptop.
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});