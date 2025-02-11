import express from "express";
import path from "path";
import cors from "cors";
import branchRoutes from "./controllers/branchRoutes";
import orderRoutes from "./controllers/orderRoutes";
import logger from "./middleware/logger";

const app: express.Express = express();
const PORT = 3000;
const apiPath = "/api/v1/";

app.use(cors());
app.use(express.json());
app.use(logger);

/**
 * Serves static files from the frontend client directory.
 */
app.use(express.static(path.join(__dirname, "../frontend/client")));

/**
 * GET /
 * Serves the main client HTML file.
 */
app.get("/", (req: express.Request, res: express.Response) => {
	try {
		res.sendFile(path.join(__dirname, "../frontend/client/index.html"));
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
});

/**
 * Serves static files from the frontend admin directory.
 */
app.use(express.static(path.join(__dirname, "../frontend/admin")));

/**
 * GET /admin
 * Serves the admin HTML file.
 */
app.get("/admin", (req: express.Request, res: express.Response) => {
	try {
		res.sendFile(path.join(__dirname, "../frontend/admin/index.html"));
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
});

/**
 * Mounts the branch routes at /api/v1/branch.
 */
app.use(`${apiPath}branch`, branchRoutes);

/**
 * Mounts the order routes at /api/v1/order.
 */
app.use(`${apiPath}order`, orderRoutes);

/**
 * Starts the server and listens on the specified port.
 */
app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
