import express from "express";
import { Order, OrderState, orders } from "../data";
import findById from "../middleware/findById";

const router = express.Router();

router.get("/", (req: express.Request, res: express.Response) => {
	try {
		res.status(200).json({ message: "Orders sent", data: orders });
	} catch (error) {
		res.status(500).send(error);
	}
});

router.get("/:id", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
	}
	const id = parseInt(req.params.id);
	const order = findById<Order>(id, orders);

	if (order) res.status(200).json({ message: "Order found", data: order });
	else res.status(404).json({ message: "Order not found" });
});

router.get("/:id", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
	}
	const id = parseInt(req.params.id);
	const branch = findById<Order>(id, orders);

	if (branch) res.status(200).json({ message: "Order found", data: branch });
	else res.status(404).json({ message: "Order not found" });
});

router.post("/", (req: express.Request, res: express.Response) => {
	const id: number = Date.now();

	
});

router.patch("/:id", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
		return;
	}
	const id = parseInt(req.params.id);
	const order = findById<Order>(id, orders);

	if (!order) {
		res.status(404).json({ message: "Order not found" });
		return;
	}


});

router.delete("/:id", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
		return;
	}
	const id = parseInt(req.params.id);
	const orderIndex = orders.findIndex((order) => order.id === id);

	if (orderIndex === -1) {
		res.status(404).json({ message: "Order not found" });
		return;
	}

	orders.splice(orderIndex, 1);
	res.status(200).json({ message: "Order deleted" });
});

export default router;
