import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  // Start with an empty array because the API has not answered yet.
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    // Ask for the jokes when this component first appears.
    axios
      .get("/api/jokes")
      .then((response) => {
        // Axios puts the server's response body inside response.data.
        setJokes(response.data);
      })
      .catch((error) => {
        // Open the browser console to see a failed request.
        console.error("Could not load jokes:", error.message);
      });
  }, []);

  return (
    <main>
      <h1>Jokes from the backend</h1>

      {/* When the response arrives, this count changes from 0 to 5. */}
      <p>Number of jokes: {jokes.length}</p>

      {/* Turn each joke object into a visible section on the page. */}
      {jokes.map((joke) => (
        <article key={joke.id}>
          <h2>{joke.title}</h2>
          <p>{joke.content}</p>
        </article>
      ))}
    </main>
  );
}

export default App;