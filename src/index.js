import express from "express";
import "./config/index.js";
import apiRoutes from "./routes/index.js";
import config from "./config/index.js";

const app = express();
const PORT = config.serverConfig.PORT;
const logger = config.logger;

console.log(`Environment: ${process.env.PORT}`);

// reads the incoming requests with JSON payloads
app.use(express.json());

// reads the incoming requests with URL-encoded payloads like requesturl may have some $ special characters
app.use(express.urlencoded({ extended: true }));

app.use("/api", apiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  // logger.info("Successfully started the server.");
});
