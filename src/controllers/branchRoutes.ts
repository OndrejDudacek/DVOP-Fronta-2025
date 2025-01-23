import express from "express";
import findById from "../middleware/findById";
import findByBranchId from "../middleware/findByBranchId";
import { Branch, branches, Order } from "../data";

const router = express.Router();

router.get("/", (req: express.Request, res: express.Response) => {
	try {
		res.status(200).json({ message: "Branches sent", data: branches });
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
	const branch = findById<Branch>(id, branches);

	if (branch) res.status(200).json({ message: "Branch found", data: branch });
	else res.status(404).json({ message: "Branch not found" });
});

router.get("/:id/order", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
	}

	const id = parseInt(req.params.id);
	const ordersInBranch: Order[] = findByBranchId(id);

	if (ordersInBranch)
		res.status(200).json({
			message: `Orders for branch ${id} found`,
			orders: ordersInBranch,
		});
	else res.status(404).json({ message: `Orders for branch ${id} not found` });
});

router.post("/", (req: express.Request, res: express.Response) => {
	const id: number = Date.now();

	if (!req.body.address) {
		res.status(400).json({ message: "There is no address" });
		return;
	}
	const address: string = req.body.address;

	const newBranch: Branch = {
		id: id,
		address: address,
	};

	branches.push(newBranch);
	res.status(200).json({
		message: "New branch was added",
		newBranch: newBranch,
	});
});

router.patch("/:id", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
		return;
	}
	const id = parseInt(req.params.id);
	const branch = findById<Branch>(id, branches);

	if (!branch) {
		res.status(404).json({ message: "Branch not found" });
		return;
	}

	if (req.body.address) {
		branch.address = req.body.address;
	} else {
		res.status(400).json({ message: "There is no address" });
		return;
	}

	res.status(200).json({
		message: "Branch updated",
		updatedBranch: branch,
	});
});

router.delete("/:id", (req: express.Request, res: express.Response) => {
	try {
		parseInt(req.params.id);
	} catch {
		res.status(400).json({ message: "Id is not a number" });
		return;
	}
	const id = parseInt(req.params.id);
	const branchIndex = branches.findIndex((branch) => branch.id === id);

	if (branchIndex === -1) {
		res.status(404).json({ message: "Branch not found" });
		return;
	}

	branches.splice(branchIndex, 1);
	res.status(200).json({ message: "Branch deleted" });
});

export default router;
