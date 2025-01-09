import express = require("express");
import path = require("path");

const app: express.Express = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "../frontend/client")));
app.get("/client", (req: express.Request, res: express.Response) => {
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

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});