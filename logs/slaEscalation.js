/* For when we want a ticket to go hiugher on the pritoiry tlist when a certain amount of times has passed 
*/

const Ticket = require("../models/Ticket");
const logTicketAction = require("./logTicketAction");

const SLA_LIMITS = {
  Low: 72,
  Medium: 48,
  High: 24,
  Critical: 8
};

const escalateTickets = async () => {
  const now = new Date();

  const tickets = await Ticket.find({
    status: { $nin: ["Resolved", "Closed"] }
  });

  for (const ticket of tickets) {
    const hoursOpen =
      (now - ticket.createdAt) / (1000 * 60 * 60);

    const limit = SLA_LIMITS[ticket.priority];

    if (hoursOpen > limit && ticket.priority !== "Critical") {
      const oldPriority = ticket.priority;

      if (ticket.priority === "Low") ticket.priority = "Medium";
      else if (ticket.priority === "Medium") ticket.priority = "High";
      else if (ticket.priority === "High") ticket.priority = "Critical";

      await ticket.save();

      await logTicketAction(
        ticket._id,
        `SLA breached: priority escalated from ${oldPriority} to ${ticket.priority}`,
        ticket.createdBy
      );
    }
  }
};

module.exports = escalateTickets;
