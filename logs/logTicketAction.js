const TicketLog = require("../models/Ticketlog");

const logTicketAction = async (ticketId, action, performedBy) => {
  try {
    await TicketLog.create({
      ticketId,
      action,
      performedBy
    });
  } catch (error) {
    console.error("Ticket log error:", error.message);
  }
};

module.exports = logTicketAction;
