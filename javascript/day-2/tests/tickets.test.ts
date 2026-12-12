import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

const app = createApp();

function ids(body: { tickets: { id: number }[] }): number[] {
  return body.tickets.map((ticket) => ticket.id);
}

describe("GET /api/tickets", () => {
  it("returns all tickets", async () => {
    const response = await request(app).get("/api/tickets");

    expect(response.status).toBe(200);
    expect(ids(response.body)).toEqual([1, 2, 3, 4, 5]);
  });

  it("gives every ticket a priority", async () => {
    const response = await request(app).get("/api/tickets");

    for (const ticket of response.body.tickets) {
      expect(["low", "medium", "high"]).toContain(ticket.priority);
    }
  });

  it("filters by status", async () => {
    expect(ids((await request(app).get("/api/tickets?status=open")).body)).toEqual([1, 4]);
    expect(ids((await request(app).get("/api/tickets?status=in_progress")).body)).toEqual([2, 5]);
    expect(ids((await request(app).get("/api/tickets?status=closed")).body)).toEqual([3]);
  });

  it("returns 400 for an unknown status", async () => {
    const response = await request(app).get("/api/tickets?status=done");

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });
});

describe("unknown routes", () => {
  it("returns a JSON 404 response", async () => {
    const response = await request(app).get("/missing");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: "Not found" });
  });
});
