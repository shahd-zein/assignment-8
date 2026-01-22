import express from "express";
import { connectDB } from "./DB/connection.db.js";
import modulesRouter from "./modules/index.js";


const port = 3000
const bootstrap = async () => {
  const app = express();
  app.use(express.json());

  await connectDB();

  app.use(modulesRouter);

  app.listen(3000, () =>
    console.log(`Server running at http://localhost:${port}`)
  );
};

export default bootstrap;
