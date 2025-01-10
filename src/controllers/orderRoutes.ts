import express = require("express");
import { Order, OrderState, orders } from "../data";

const router = express.Router();

router.get("/", (req: express.Request, res: express.Response) => {
  try {
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).send(error);
  }
});

export default router;