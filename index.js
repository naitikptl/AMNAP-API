const db = require("./config/db");
const express = require("express");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: true, // This allows all origins - use only for development
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use(express.json());

const userRoutes = require("./routes/user");
app.use("/api", userRoutes);
app.use("/api/users", userRoutes);

const verifyDatabaseConnection = async () => {
  try {
    const { verifyConnection } = require("./config/db");
    return await verifyConnection();
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    console.log("⚠️ Continuing without database connection...");
    return false;
  }
};

const movieRoutes = require("./routes/movies");
app.use("/api", movieRoutes);

async function initializeApp() {
  try {
    const isDbConnected = await verifyDatabaseConnection();

    if (isDbConnected) {
      console.log("🗄️ Database integration successful");
      console.log("📊 User management and plans ready");
    } else {
      console.log("🔄 Running in fallback mode");
    }

    // Start server
    const port = process.env.PORT || 3000;
    const server = app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });

    server.on("error", (error) => {
      console.error("Failed to start server", error);
      process.exit(1);
    });
  } catch (error) {
    console.error("Initialization failed", error);
  }
}

initializeApp();
