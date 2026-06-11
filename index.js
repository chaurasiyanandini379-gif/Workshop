const express = require("express");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

//pc issue 
const dns = require("dns");

dns.setServers(['8.8.8.8', '8.8.4.4']);
// issue 

const envRootPath = path.resolve(__dirname, ".env");
const envFallbackPath = path.resolve(__dirname, "uttiles", ".env");
const envPath = fs.existsSync(envRootPath) ? envRootPath : envFallbackPath;

dotenv.config({ path: envPath });
if (!process.env.MONGO_URI) {
  console.error(`MONGO_URI is not defined in environment variables. Checked env path: ${envPath}`);
}

const connectDB = require("./config/db");

const app = express();


app.use(express.json());
const helloRoutes = require("./routes/helloRoutes");
const userRoutes = require("./routes/userRoutes");
const profileRoutes = require("./routes/profileRoutes");

app.use("/api/users", userRoutes);
app.use("/api", profileRoutes);
app.use("/api", helloRoutes);
const PORT =  5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT}`);
    });
  } catch (err) {
    console.error(err.message || err);
    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT} without database connection.`);
    });
  }
};

startServer();