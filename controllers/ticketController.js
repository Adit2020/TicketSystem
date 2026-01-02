/*
Write logic to:

Create tickets

Enforce status flow rules

Automatically set status to "In Progress" on assignment

Add resolution notes

Close tickets

*/

const Ticket = require("../models/Ticket");
const logTicketAction = require("../logs/logTicketAction");

// CREATE TICKET
const createTicket = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;

    const ticket = await Ticket.create({
      title,
      description,
      category,
      priority,
      createdBy: req.user._id
    });

    await logTicketAction(
        ticket._id,
        "Ticket created",
        req.user._id
      );

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: "Failed to create ticket" });
  }
};

// GET ALL TICKETS
const getTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tickets" });
  }
};

// GET SINGLE TICKET
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch ticket" });
  }
};

// UPDATE STATUS (ENFORCE FLOW)
const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Open",
      "In Progress",
      "Waiting",
      "Resolved",
      "Closed"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    // Prevent reopening closed tickets
    if (ticket.status === "Closed") {
      return res
        .status(400)
        .json({ message: "Closed tickets cannot be modified" });
    }

    ticket.status = status;
    await ticket.save();

    await logTicketAction(
        ticket._id,
        `Status changed to ${status}`,
        req.user._id
      );

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

// ASSIGN TICKET (AUTO SET IN PROGRESS)
const assignTicket = async (req, res) => {
  try {
    const { agentId } = req.body;

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    ticket.assignedTo = agentId;
    ticket.status = "In Progress"; // ITSM rule
    await ticket.save();

    await logTicketAction(
        ticket._id,
        "Ticket assigned and moved to In Progress",
        req.user._id
      );
      

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: "Failed to assign ticket" });
  }
};

// RESOLVE & CLOSE TICKET
const resolveTicket = async (req, res) => {
  try {
    const { resolutionNotes } = req.body;

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    ticket.resolutionNotes = resolutionNotes;
    ticket.status = "Closed";
    await ticket.save();

    await logTicketAction(
        ticket._id,
        "Ticket resolved and closed",
        req.user._id
      );

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: "Failed to resolve ticket" });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
  assignTicket,
  resolveTicket
};
