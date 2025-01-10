import express = require("express");
import path = require("path");
import branchRoutes from "./controllers/branchRoutes";
import orderRoutes from "./controllers/orderRoutes";

const app: express.Express = express();
const PORT = 3000;
const apiPath = "/api/v1/";

app.use(express.static(path.join(__dirname, "../frontend/client")));
app.get("/", (req: express.Request, res: express.Response) => {
	try {
		res.sendFile(path.join(__dirname, "../frontend/client/index.html"));
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
});

app.use(express.static(path.join(__dirname, "../frontend/admin")));
app.get("/admin", (req: express.Request, res: express.Response) => {
	try {
		res.sendFile(path.join(__dirname, "../frontend/admin/index.html"));
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
});

app.use(`${apiPath}branch`, branchRoutes);
app.use(`${apiPath}order`, orderRoutes);

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
