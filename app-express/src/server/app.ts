import bodyParser from "body-parser";
import cors from "cors";
import express, {
	type NextFunction,
	type Request,
	type Response,
} from "express";
import api_endpoints from "../api/index";
import { errorHandler } from "../middleware/errorHandler";

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/", does_method_exist, api_endpoints);

app.get("*", (req: Request, res: Response) => {
	res.status(404).send("404 Not Found");
});

function does_method_exist(req: Request, res: Response, next: NextFunction) {
	next();
}

// Error handler must be last
app.use(errorHandler);

export default app;
