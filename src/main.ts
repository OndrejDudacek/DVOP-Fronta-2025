import express = require("express");

const app: express.Express = express();
const PORT = 3000;

app.get("/", (req: express.Request, res: express.Response) => {
	res.send("Hello, TypeScript with Express!");
});

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});