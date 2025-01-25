import express from "express";
import findById from "../middleware/findById";
import findByBranchId from "../middleware/findByBranchId";
import { Branch, branches, Order } from "../data";

const router = express.Router();

/**
 * GET /branches
 * Retrieves all branches.
 * Responds with a JSON object containing a message and the list of all branches.
 */
router.get("/", (req, res) => {
    try {
        res.status(200).json({ message: "Branches sent", data: branches });
	} catch (error) {
		res.status(500).send(error);
    }
});

/**
 * GET /branches/:id
 * Retrieves a branch by its ID.
 * Responds with a JSON object containing a message and the branch data if found,
 * or an error message if the branch is not found or the ID is invalid.
 */
router.get("/:id", (req, res) => {
    try {
        parseInt(req.params.id);
    } catch {
        res.status(400).json({ message: "Id is not a number" });
        return;
    }
    const id = parseInt(req.params.id);
    const branch = findById<Branch>(id, branches);

    if (branch) {
        res.status(200).json({ message: "Branch found", data: branch });
    } else {
        res.status(404).json({ message: "Branch not found" });
    }
});

/**
 * GET /branches/:id/order
 * Retrieves orders for a specific branch by its ID.
 * Responds with a JSON object containing a message and the list of orders for the branch if found,
 * or an error message if the branch is not found or the ID is invalid.
 */
router.get("/:id/order", (req, res) => {
    try {
        parseInt(req.params.id);
    } catch {
        res.status(400).json({ message: "Id is not a number" });
        return;
    }
    const id = parseInt(req.params.id);
    const ordersInBranch: Order[] = findByBranchId(id);

    if (ordersInBranch.length > 0) {
        res.status(200).json({
            message: `Orders for branch ${id} found`,
            orders: ordersInBranch,
        });
    } else {
        res.status(404).json({ message: `Orders for branch ${id} not found` });
    }
});

/**
 * POST /branches
 * Creates a new branch.
 * Expects a JSON body with the following properties:
 * - address: The address of the branch (required).
 * Responds with a JSON object containing a message and the newly created branch.
 */
router.post("/", (req, res) => {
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

/**
 * PATCH /branches/:id
 * Updates a branch by its ID.
 * Expects a JSON body with the following properties (all optional):
 * - address: The address of the branch.
 * Responds with a JSON object containing a message and the updated branch,
 * or an error message if the branch is not found or the ID is invalid.
 */
router.patch("/:id", (req, res) => {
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

/**
 * DELETE /branches/:id
 * Deletes a branch by its ID.
 * Responds with a JSON object containing a message indicating whether the branch was successfully deleted,
 * or an error message if the branch is not found or the ID is invalid.
 */
router.delete("/:id", (req, res) => {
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