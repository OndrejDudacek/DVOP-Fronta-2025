import express from "express";
import { Branch, branches } from "../data";

const router = express.Router();

router.get("/", (req: express.Request, res: express.Response) => {
	try {
		res.status(200).json({ message: "Branches sent", data: branches });
	} catch (error) {
		res.status(500).send(error);
	}
});

export default router;
