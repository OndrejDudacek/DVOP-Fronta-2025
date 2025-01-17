import express from "express";
import path from "path";
import cors from "cors";
import branchRoutes from "./controllers/branchRoutes";
import orderRoutes from "./controllers/orderRoutes";

const app: express.Express = express();
const PORT = 3000;
const apiPath = "/api/v1/";

app.use(cors());
app.use(express.json());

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
