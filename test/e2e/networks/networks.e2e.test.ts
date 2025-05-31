import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import {
  TEST_USERS,
  beforeEachNetworkE2e,
  afterEachNetworkE2e,
} from "@test/e2e/lifecycle";

describe("Networks (e2e)", () => {
  let tokenADMIN: string;
  let tokenOPERATOR: string;
  let tokenVIEWER: string;
  let tokenInvalid: string;

  beforeAll(async () => {
    await beforeEachNetworkE2e();
    tokenADMIN = generateToken(TEST_USERS.admin);
    tokenOPERATOR = generateToken(TEST_USERS.operator);
    tokenVIEWER = generateToken(TEST_USERS.viewer);
    tokenInvalid = generateToken({ username: "invalid", password: "invalid" });
  });

  afterAll(async () => {
    await afterEachNetworkE2e();
  });

  //-----------------------------------------GET /api/v1/networks          -----------------------------------------
  it("get all networks: ok", async () => {
    const res = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", `Bearer ${tokenADMIN}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);

    const network_codes = res.body.map((network: any) => network.code);

    const network_names = res.body.map((network: any) => network.name);
    const network_descriptions = res.body.map(
      (network: any) => network.description
    );
    const networks = res.body;

    expect(network_codes).toEqual(["NET01", "NET02"]);
    expect(network_names).toEqual(["Network 1", "Network 2"]);
    expect(network_descriptions).toEqual(["Test Network 1", "Test Network 2"]);
    expect(networks).toEqual([
      {
        code: "NET01",
        name: "Network 1",
        description: "Test Network 1",
        gateways: [
          {
            macAddress: "GAT01",
            name: "Gateway1",
          },
        ],
      },
      {
        code: "NET02",
        name: "Network 2",
        description: "Test Network 2",
      },
    ]);
  });

  it("get all networks: unauthorized", async () => {
    const res = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", `Bearer invalid`);

    expect(res.status).toBe(401);
  });

  it("get all networks: unauthorized, no bearer", async () => {
    const res = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", `invalid`);

    expect(res.status).toBe(401);
  });

  it("get all networks: unauthorized, user not found", async () => {
    const res = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", `Bearer ${tokenInvalid}`);

    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/Unauthorized/);
  });

  //-----------------------------------------POST /api/v1/networks-----------------------------------------
  it("create network: ok", async () => {
    const newNetwork = {
      code: "NET03",
      description: "Test Network 3",
    };

    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${tokenADMIN}`)
      .send(newNetwork);

    expect(res.status).toBe(201);
  });

  it("create network: unauthorized", async () => {
    const newNetwork = {
      code: "NET03",
      name: "Network 3",
    };

    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer invalid`)
      .send(newNetwork);

    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/Unauthorized/);
  });

  it("create network: forbidden", async () => {
    const newNetwork = {
      code: "NET03",
      description: "Test Network 3",
    };

    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${tokenVIEWER}`)
      .send(newNetwork);

    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/Forbidden/);
  });

  it("create network: conflict", async () => {
    const newNetwork = {
      code: "NET02",
      name: "Network 3",
      description: "Test Network 3",
    };

    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${tokenADMIN}`)
      .send(newNetwork);

    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/already exists/);
  });

  //------------------------------------- GET /api/v1/networks/:code---------------------------------
  it("get network by code: ok", async () => {
    const res = await request(app)
      .get(`/api/v1/networks/NET01`)
      .set("Authorization", `Bearer ${tokenVIEWER}`);

    expect(res.status).toBe(200);
  });

  it("get network by code: not found", async () => {
    const res = await request(app)
      .get(`/api/v1/networks/inexistent`)
      .set("Authorization", `Bearer ${tokenVIEWER}`);
    expect(res.status).toBe(404);
    expect(res.body.message).toMatch(/not found/);
  });

  it("get network by code: unauthorized", async () => {
    const res = await request(app)
      .get(`/api/v1/networks/NET03`)
      .set("Authorization", `Bearer invalid`);
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/Unauthorized/);
  });
  //------------------------------------ PATCH /api/v1/networks/:code----------------------------------
  it("update network, same code: ok", async () => {
    const network = {
      code: "NET01",
      name: "new name",
      description: "nuova Test Network 1",
    };

    const res = await request(app)
      .patch("/api/v1/networks/NET01")
      .set("Authorization", `Bearer ${tokenOPERATOR}`)
      .send(network);

    expect(res.status).toBe(204);
  });

  it("update network, different code: ok", async () => {
    const network = {
      code: "NET_NEW",
      description: "Test Network 3",
    };

    const res = await request(app)
      .patch("/api/v1/networks/NET01")
      .set("Authorization", `Bearer ${tokenADMIN}`)
      .send(network);

    expect(res.status).toBe(204);
  });

  it("update network: unauthorized", async () => {
    const network = {
      code: "NET03",
      name: "Network 3",
    };

    const res = await request(app)
      .patch("/api/v1/networks/NET_01")
      .set("Authorization", `Bearer invalid`)
      .send(network);

    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/Unauthorized/);
  });

  it("update network: forbidden", async () => {
    const network = {
      code: "NET03",
      description: "Test Network 3",
    };

    const res = await request(app)
      .patch("/api/v1/networks/NET01")
      .set("Authorization", `Bearer ${tokenVIEWER}`)
      .send(network);

    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/Forbidden/);
  });

  it("update network: conflict", async () => {
    const network = {
      code: "NET_NEW",
      name: "Network 3",
      description: "Test Network 3",
    };

    const res = await request(app)
      .patch("/api/v1/networks/NET02")
      .set("Authorization", `Bearer ${tokenADMIN}`)
      .send(network);

    expect(res.status).toBe(409);
    expect(res.body.message).toMatch(/already exists/);
  });

  it("update network: not found", async () => {
    const network = {
      code: "NET03",
      name: "Network 3",
      description: "Test Network 3",
    };

    const res = await request(app)
      .patch("/api/v1/networks/inexistent")
      .set("Authorization", `Bearer ${tokenADMIN}`)
      .send(network);

    expect(res.status).toBe(404);
    expect(res.body.message).toMatch(/not found/);
  });

  //----------------------------------DELETE /api/v1/networks/:code----------------------------------

  it("delete network by code: ok", async () => {
    const res = await request(app)
      .delete(`/api/v1/networks/NET_NEW`)
      .set("Authorization", `Bearer ${tokenOPERATOR}`);

    expect(res.status).toBe(204);
  });

  it("delete network by code: not found", async () => {
    const res = await request(app)
      .delete(`/api/v1/networks/inexistent`)
      .set("Authorization", `Bearer ${tokenADMIN}`);
    expect(res.status).toBe(404);
    expect(res.body.message).toMatch(/not found/);
  });

  it("delete network by code: unauthorized", async () => {
    const res = await request(app)
      .delete(`/api/v1/networks/NET02`)
      .set("Authorization", `Bearer invalid`);
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/Unauthorized/);
  });

  it("delete network by code: forbidden", async () => {
    const res = await request(app)
      .delete(`/api/v1/networks/NET02`)
      .set("Authorization", `Bearer ${tokenVIEWER}`);
    expect(res.status).toBe(403);
    expect(res.body.message).toMatch(/Forbidden/);
  });
});
