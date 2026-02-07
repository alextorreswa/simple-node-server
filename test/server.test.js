import request from "supertest";
import { server } from "../server.js";

describe("Simple Node Server", () => {
  beforeAll((done) => {
    process.env.NODE_ENV = "test";
    server.listen(0, done); // use random available port
  });

  afterAll((done) => {
    server.close(done);
  });

  // ✅ NORMAL CASES (3)

  test("Normal 1: GET / returns 200 and HTML", async () => {
    const res = await request(server).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toContain("text/html");
    expect(res.text).toContain("Welcome to My Node Server");
  });

  test("Normal 2: GET /about returns 200 and text", async () => {
    const res = await request(server).get("/about");
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toContain("text/plain");
    expect(res.text).toContain("About page");
  });

  test("Normal 3: Unknown route returns 404", async () => {
    const res = await request(server).get("/random");
    expect(res.statusCode).toBe(404);
    expect(res.text).toBe("Not found");
  });

  // ✅ EDGE CASES (3)

  test("Edge 1: GET /about?x=1 still returns about (ignores query)", async () => {
    const res = await request(server).get("/about?x=1");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("About page");
  });

  test("Edge 2: POST / returns 404 (only GET supported)", async () => {
    const res = await request(server).post("/");
    expect(res.statusCode).toBe(404);
    expect(res.text).toBe("Not found");
  });

  test("Edge 3: Route is case sensitive: /About returns 404", async () => {
    const res = await request(server).get("/About");
    expect(res.statusCode).toBe(404);
    expect(res.text).toBe("Not found");
  });
});
