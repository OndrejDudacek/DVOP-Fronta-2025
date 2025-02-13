import express from "express";
import { Order, OrderState, orders } from "../data";
import findById from "../middleware/findById";

const router = express.Router();

/**
 * GET /order
 * Retrieves all orders.
 * Responds with a JSON object containing a message and the list of all orders.
 */
router.get("/", (req, res) => {
	try {
		res.status(200).json({ message: "Orders sent", data: orders });
	} catch (error) {
		res.status(500).send(error);
	}
});

/**
 * GET /order/:id
 * Retrieves an order by its ID.
 * Responds with a JSON object containing a message and the order data if found,
 * or an error message if the order is not found or the ID is invalid.
 */
router.get("/:id", (req, res) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
		return;
	}
	const id = parseInt(req.params.id);
	const order = findById<Order>(id, orders);

	if (order) {
		res.status(200).json({ message: "Order found", data: order });
	} else {
		res.status(404).json({ message: "Order not found" });
	}
});

/**
 * POST /order
 * Creates a new order.
 * Expects a JSON body with the following properties:
 * - number: The order number (required, must be a number).
 * - description: The description of the order (optional).
 * - branchId: The ID of the branch associated with the order (required, must be a number).
 * Responds with a JSON object containing a message and the newly created order.
 */
router.post("/", (req, res) => {
	const id: number = Date.now();

	if (req.body.number === undefined || req.body.number === null) {
		res.status(400).json({ message: "Number is missing" });
		return;
	} else if (typeof req.body.number !== "number") {
		res.status(400).json({ message: "Number is not a number" });
		return;
	}
	const number: number = req.body.number;

	const description: string = req.body.description
		? req.body.description
		: "";

	const state: OrderState = OrderState.InProgress;

	if (!req.body.branchId) {
		res.status(400).json({ message: "Branch ID is missing" });
		return;
	}
	const branchId: number = req.body.branchId;

	const newOrder: Order = {
		id: id,
		number: number,
		description: description,
		state: state,
		branchId: branchId,
	};

	orders.push(newOrder);
	res.status(200).json({
		message: "New order was added",
		newOrder: newOrder,
	});
});

/**
 * PATCH /order/:id
 * Updates an order by its ID.
 * Expects a JSON body with the following properties:
 * - number: The order number (must be a number).
 * - description: The description of the order.
 * - state: The state of the order (must be a valid OrderState).
 * - branchId: The ID of the branch associated with the order (must be a number).
 * Responds with a JSON object containing a message and the updated order,
 * or an error message if the order is not found or the ID is invalid.
 */
router.patch("/:id", (req, res) => {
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

	if (req.body.number) {
		order.number = req.body.number;
	}
	if (req.body.description) {
		order.description = req.body.description;
	}
	if (req.body.state) {
		order.state = req.body.state;
	}
	if (req.body.branchId) {
		order.branchId = req.body.branchId;
	}

	res.status(200).json({
		message: "Order updated",
		updatedOrder: order,
	});
});

router.delete("/:id", (req, res) => {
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
