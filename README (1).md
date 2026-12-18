# How React gets data from Express

Where do the jokes on this page come from? Open the React component and you’ll find an empty array. Open the Express server and you’ll find five jokes. This project shows how an HTTP request gets those jokes from the server into the browser, and how React updates the page when they arrive.

## Run it and see both sides

You’ll need Git, Node.js 22.12 or newer, and npm. The repository includes a built copy of the frontend, so you can see the whole app with one server.

```sh
git clone https://github.com/atharv-0610/BAckend-Learning.git
cd BAckend-Learning/backend
npm ci
npm start
```

Keep that terminal running and open these two addresses side by side.

| Open in your browser | What you should see |
| --- | --- |
| [The page](http://localhost:3000/) | **Jokes from the backend**, a count of 5, and a title and paragraph for each joke |
| [The API](http://localhost:3000/api/jokes) | A JSON array with the same five jokes. Each object has an `id`, a `title`, and `content`. |

Find **The missing semicolon** in both tabs. The API tab shows the object Express sends. The page tab shows what React does with that object.

## Follow one joke from server to screen

1. **React draws the first version of the page.** In [App.jsx](frontend/src/App.jsx), `useState([])` gives the component an empty list. At this point `jokes.length` is zero.
2. **The browser asks for data.** After the component mounts, its `useEffect` calls `axios.get("/api/jokes")`. The leading slash means “start at the root of the site I’m viewing.” With the one-server setup above, the request goes to `http://localhost:3000/api/jokes`.
3. **Express answers.** In [server.js](backend/server.js), `app.get("/api/jokes", ...)` matches that request. The handler creates the five joke objects and calls `res.json(jokes)` to send the array back as JSON.
4. **React updates the screen.** Axios makes the returned array available as `response.data`. Calling `setJokes(response.data)` tells React to render again. Now `jokes.length` is five, and `jokes.map(...)` turns each object into an article. The title goes in an `<h2>`, the content in a `<p>`, and the ID gives React a stable key.

**See the request yourself.** On the page tab, open Developer Tools → **Network**, select **Fetch/XHR**, and reload. Select **jokes**. Under **Headers**, look for `GET` and status `200`. Under **Response**, find the title of the first joke and compare it with the first heading on the page.

## Edit the frontend with live updates

Keep the backend running. Open a second terminal in the cloned repository’s root folder and run:

```sh
cd frontend
npm ci
npm run dev
```

Open the **Local** URL Vite prints, usually `http://localhost:5173`. Change the heading in [App.jsx](frontend/src/App.jsx) and save. You should see the heading change in this tab.

| When you open… | Who serves the page? | Where does `/api/jokes` go? |
| --- | --- | --- |
| The Express URL on port 3000 | Express serves the built files in `backend/dist`. | Straight to the Express route on the same port. |
| The Vite URL during development | Vite serves the frontend source with live updates. | The browser requests the Vite URL. Vite forwards paths starting with `/api` to Express on port 3000 using [vite.config.js](frontend/vite.config.js). |

That forwarding rule is called a **proxy**. It explains why the same Axios call works in both setups. If you change the backend’s `PORT`, update the proxy target to match and restart Vite.

## Try it yourself

Add a sixth object to the `jokes` array in [server.js](backend/server.js). Give it a unique `id`, a `title`, and some `content`. Save the file, stop the backend with **Ctrl+C**, and run `npm start` again from `backend`. Refresh the API tab and the page. You should see six objects in one and **Number of jokes: 6** in the other. Which line in React made the count update without you editing it?

## If the result looks different

| Symptom | What to check |
| --- | --- |
| The heading appears but the count stays at zero | Open the API URL directly. If it fails, check the backend terminal. If it returns five jokes, inspect the page’s Network request and browser console. In development, check that Vite’s proxy points to the running backend. |
| Frontend edits don’t show up on port 3000 | Open Vite’s Local URL to see source edits. Port 3000 serves the saved build. To refresh that copy, run `npm run build` from `frontend`, then copy the contents of `frontend/dist` into `backend/dist`. |
| npm reports a missing package file or script | Check your terminal’s folder. Run `npm start` from `backend` and `npm run dev` from `frontend`. Each has its own package file and dependencies. |
