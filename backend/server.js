require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const path = require("path");

const authRoutes = require("./routes/auth");
const accountRoutes = require("./routes/accounts");
const objectRoutes = require("./routes/objects");
const recordRoutes = require("./routes/records");
const lookupRoutes = require("./routes/lookups");
const app = express();

app.use(cors());
app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET || "salesconnect-secret",
    resave: false,
    saveUninitialized: false
}));

app.use("/auth", authRoutes);
app.use("/accounts", accountRoutes);
app.use("/objects", objectRoutes);
app.use("/records", recordRoutes);
app.use("/lookups", lookupRoutes);
// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
