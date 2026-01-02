/* Create routes for:

POST /tickets

GET /tickets

GET /tickets/:id

PUT /tickets/:id/status

PUT /tickets/:id/assign

PUT /tickets/:id/resolve
*/

const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
  assignTicket,
  resolveTicket
} = require("../controllers/ticketController");

const router = express.Router();

// Create ticket
router.post("/", authMiddleware, createTicket);

// Get all tickets
router.get("/", authMiddleware, getTickets);

// Get ticket by ID
router.get("/:id", authMiddleware, getTicketById);

// Update ticket status
router.put("/:id/status", authMiddleware, updateTicketStatus);

// Assign ticket to agent
router.put("/:id/assign", authMiddleware, assignTicket);

// Resolve & close ticket
router.put("/:id/resolve", authMiddleware, resolveTicket);

module.exports = router;
