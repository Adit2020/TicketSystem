const express = require("express");
require("dotenv").config();

// DB
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes");

// SLA Escalation
const escalateTickets = require("./logs/slaEscalation"); // adjust path if using logs folder

const app = express();
app.use((req, res, next) => {
  console.log("INCOMING:", req.method, req.url);
  next();
});
// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);

// Connect to MongoDB
connectDB();

console.log(process.env.MONGO_URI);

// Start server
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Run SLA escalation every hour
setInterval(() => {
  escalateTickets();
}, 60 * 60 * 1000);


//"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NGM5ZTU3MGY1NzEwYmY3N2YxYmExOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY2NjI5Mjg1LCJleHAiOjE3NjY3MTU2ODV9.k_kUR1zs39IqmMA2u88ZXqKuyBx_A5sdTMUZUYXgXwU"