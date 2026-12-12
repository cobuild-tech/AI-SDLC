import type { Ticket } from "../types/ticket.js";

export const tickets: Ticket[] = [
  { id: 1, title: "Cannot sign in", status: "open", priority: "high" },
  { id: 2, title: "Invoice total is incorrect", status: "in_progress", priority: "medium" },
  { id: 3, title: "Export completed", status: "closed", priority: "low" },
  { id: 4, title: "Reset password email missing", status: "open", priority: "medium" },
  { id: 5, title: "VPN drops every hour", status: "in_progress", priority: "high" }
];
