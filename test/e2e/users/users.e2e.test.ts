import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { UserDAO } from "@models/dao/UserDAO";
import { UserRepository } from "@repositories/UserRepository";

describe("/users (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    await beforeAllE2e();
    token = generateToken(TEST_USERS.admin);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  it("get all users: ok", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);

    const usernames = res.body.map((u: any) => u.username).sort();
    const types = res.body.map((u: any) => u.type).sort();

    expect(usernames).toEqual(["admin", "operator", "viewer"]);
    expect(types).toEqual(["admin", "operator", "viewer"]);
  });
  it("get user by username: ok", async () => {
    const res = await request(app)
      .get("/api/v1/users/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.username).toBe("admin");
    expect(res.body.type).toBe("admin");
  });
  it("delete user by username: ok", async () => {
    const res = await request(app)
      .delete("/api/v1/users/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(204);
  });

  it("auth ok", async () => {
    const res = await request(app)
      .post("/api/v1/auth")
      .send({ username: TEST_USERS.operator.username, password: TEST_USERS.operator.password });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it("auth ok", async () => {
    const res = await request(app)
      .post("/api/v1/auth")
      .send({ username: TEST_USERS.operator.username, password: "wrongPass" });

    expect(res.status).toBe(401);
    expect(res.body.token).not.toBeDefined();
  });
});
