import { Router } from "express";
import { listTickets } from "../services/ticketService.js";
import { isTicketStatus, TICKET_STATUSES } from "../types/ticket.js";

export const ticketsRouter = Router();

ticketsRouter.get("/", (request, response) => {
  const { status } = request.query;

  if (status === undefined) {
    response.json({ tickets: listTickets() });
    return;
  }

  if (typeof status !== "string" || !isTicketStatus(status)) {
    response.status(400).json({ error: `Invalid status. Use one of: ${TICKET_STATUSES.join(", ")}` });
    return;
  }

  response.json({ tickets: listTickets(status) });
});
