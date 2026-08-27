import express from "express";
import routes from "./routes/index.js"
import helmet from "helmet";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use("/api/", routes);

export default app;
