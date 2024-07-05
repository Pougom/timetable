import { jest } from "@jest/globals";
import request from "supertest";
import app from "../../app.js";
import { app_db } from "../../services/db.js";
import Course from "../../types/Course.js";

describe("GET /today", () => {
  it("should return the list of courses for today", async () => {
    jest.spyOn(app_db, "query").mockResolvedValueOnce({
      rows: [
        {
          id: 0,
          short_name: "SWT",
          name: "Softwaretechnik",
          lecturer: "Herr Prof. Dr. Mustermann",
          teaching_semester: "WS 2021/22",
          room: "A123",
          extended_info: "V",
        },
        {
          id: 1,
          short_name: "DBS",
          name: "Datenbanksysteme",
          lecturer: "Frau Prof. Dr. Musterfrau",
          teaching_semester: "WS 2021/22",
          room: "A124",
          extended_info: "V",
        },
      ] as Course[],
    });

    const response = await request(app).get("/api/course/today");
    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.any(Array));
    // Add more assertions to validate the response data
  });

  it("should handle server errors", async () => {
    // Mock the database query to throw an error
    jest.spyOn(app_db, "query").mockRejectedValueOnce(new Error("Database error") as never);

    const response = await request(app).get("/api/course/today");
    expect(response.status).toBe(500);
    expect(response.body).toEqual({ message: "Server error" });
  });
});
