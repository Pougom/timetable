import request from "supertest";
import app from "../app.js";

describe("Course Routes", () => {
  describe("GET /today", () => {
    it("should get courses for today", async () => {
      const response = await request(app).get("/api/course/today");
      expect(response.status).toBe(200);
    });

    it("should return JSON data", async () => {
      const response = await request(app).get("/api/course/today");
      expect(response.type).toBe("application/json");
    });

    it("should return an array of course objects", async () => {
      const response = await request(app).get("/api/course/today");
      expect(response.body).toBeInstanceOf(Array);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty("start_time");
      expect(response.body[0]).toHaveProperty("end_time");
      expect(response.body[0]).toHaveProperty("name");
      expect(response.body[0]).toHaveProperty("lecturer");
      expect(response.body[0]).toHaveProperty("teaching_semester");
      expect(response.body[0]).toHaveProperty("room");
      expect(response.body[0]).toHaveProperty("extended_info");
    });
  });
});
