const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get("/", (req, res) => {
	res.status(200).json({ message: "Hospital Patient API is running" });
});

app.use("/patients", patientRoutes);

app.use((req, res) => {
	res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

const startServer = async () => {
	try {
		await connectDB();
		app.listen(PORT, () => {
			console.log(`Server running on port ${PORT}`);
		});
	} catch (error) {
		console.error("Failed to start server:", error.message);
		process.exit(1);
	}
};

startServer();
