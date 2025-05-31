import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorRepository } from "@repositories/SensorRepository";

describe("GatewayRoutes create (e2e)", () => {
  let tokenAdmin: string;
  let tokenViewer: string;

  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenViewer = generateToken(TEST_USERS.viewer);
    const networkRepository=new NetworkRepository();
    await networkRepository.createNetwork("net123");
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  const networkCode = "net123";
  const gatewayMac = "abc123";

  it("create gateway", async () => {
    const res = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        macAddress: gatewayMac,
        name: "Test Gateway",
        description: "This is a test gateway"
      });

    expect(res.status).toBe(201);
  });

   it("create gateway without name and description", async () => {
    const res = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        macAddress: gatewayMac+"2",
      });

    expect(res.status).toBe(201);
  });

  it("create gateway: network not found", async () => {
  const res = await request(app)
    .post(`/api/v1/networks/fake/gateways`)
    .set("Authorization", `Bearer ${tokenAdmin}`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "No network"
    });

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("create gateway: unauthorized", async () => {
    const res = await request(app)
    .post(`/api/v1/networks/${networkCode}/gateways`)
    .set("Authorization", `Bearer faketoken`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "No token"
    });

        expect(res.status).toBe(401); 
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("create gateway: insufficent rights", async () => {
    const res = await request(app)
    .post(`/api/v1/networks/${networkCode}/gateways`)
    .set("Authorization", `Bearer ${tokenViewer}`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "No token"
    });

        expect(res.status).toBe(403); 
        expect(res.body.name).toMatch(/InsufficientRightsError/);
    });

    
    it("create gateway: conflict error", async () => {
    const gatewayRepository=new GatewayRepository();
    await gatewayRepository.createGateway(networkCode,"g123","name","desc");
    const res = await request(app)
    .post(`/api/v1/networks/${networkCode}/gateways`)
    .set("Authorization", `Bearer ${tokenAdmin}`)
    .send({
      macAddress: "g123",
      name: "Should Fail",
      description: "conflict error"
    });

        expect(res.status).toBe(409); 
        expect(res.body.name).toMatch(/ConflictError/);
    });
  
})

describe("GatewayRoutes get and getAll (e2e)", () => {
    let tokenAdmin: string;
  let tokenViewer: string;

  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenViewer = generateToken(TEST_USERS.viewer);
    const networkRepository=new NetworkRepository();
    await networkRepository.createNetwork("net123");
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  const networkCode = "net123";
  const gatewayMac = "abc123";

  it("get all gateways", async () => {
        const gatewayRepository=new GatewayRepository();
        await gatewayRepository.createGateway(networkCode,"g123","name","desc");
        await gatewayRepository.createGateway(networkCode,"g456","name2","desc2");
        const sensorRepository=new SensorRepository();
        await sensorRepository.createSensor("g123","s123","sensor1","desc","variable","unit")
    const res = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways`)
      .set("Authorization", `Bearer ${tokenAdmin}`);

      const gatewayMacs=res.body.map((g:any)=>g.macAddress).sort();
    expect(res.status).toBe(200);
    expect(res.body[0].sensors[0]).toEqual({
      macAddress:"s123",
      name:"sensor1",
      description:"desc",
      variable:"variable",
      unit:"unit"
    });
    expect(gatewayMacs).toEqual(["g123","g456"]);
    
  });

  it("get all gateway: unauthorized", async () => {
    const res = await request(app)
    .get(`/api/v1/networks/${networkCode}/gateways`)
    .set("Authorization", `Bearer faketoken`)

        expect(res.status).toBe(401); 
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("get all gateway: network not found", async () => {
  const res = await request(app)
    .get(`/api/v1/networks/failcode/gateways`)
    .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    
    it("get gateway", async () => {
        const gatewayRepository=new GatewayRepository();
        await gatewayRepository.createGateway(networkCode,gatewayMac,"name","desc");
        const sensorRepository=new SensorRepository();
        await sensorRepository.createSensor(gatewayMac,"sensor","sensor","sensor desc","variable","unit")
    const res = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res.status).toBe(200);
    expect(res.body.macAddress).toEqual(gatewayMac);
    expect(res.body.sensors).toHaveLength(1);
    expect(res.body.sensors[0].macAddress).toEqual("sensor");
  });

  it("get gateway: network not found", async () => {
  const res = await request(app)
      .get(`/api/v1/networks/failcode/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get gateway: gateway not found", async () => {
  const res = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/failcode`)
    .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get gateway: unauthorized", async () => {
    const res = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer faketoken`);

        expect(res.status).toBe(401); 
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

})

describe("GatewayRoutes update (e2e)", () => {
    let tokenAdmin: string;
  let tokenViewer: string;

  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenViewer = generateToken(TEST_USERS.viewer);
    const networkRepository=new NetworkRepository();
    await networkRepository.createNetwork("net123");
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  const networkCode = "net123";
  const gatewayMac = "abc123";

it("update gateway", async () => {
        const gatewayRepository=new GatewayRepository();
        await gatewayRepository.createGateway(networkCode,gatewayMac,"name","desc");
    const res = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        macAddress: "newMac",
        name: "Updated Gateway",
        description: "Updated description"
      });

    expect(res.status).toBe(204);

  });

  it("update gateway without changing macAddress", async () => {
        const gatewayRepository=new GatewayRepository();
        const gatewayMac2=gatewayMac+"2";
        await gatewayRepository.createGateway(networkCode,gatewayMac2,"name","desc");
    const res = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac2}`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        name: "Updated Gateway",
        description: "Updated description"
      });

    expect(res.status).toBe(204);

  });

  it("update gateway: network not found", async () => {
  const res = await request(app)
      .patch(`/api/v1/networks/failcode/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenAdmin}`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "No network"
    });

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("update gateway: gateway not found", async () => {
  const res = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/failcode`)
    .set("Authorization", `Bearer ${tokenAdmin}`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "mac already exist"
    });

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("update gateway: unauthorized", async () => {
    const res = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer faketoken`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "No token"
    });

        expect(res.status).toBe(401); 
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("update gateway: insufficent rights", async () => {
    const res = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenViewer}`)
    .send({
      macAddress: "fail123",
      name: "Should Fail",
      description: "No token"
    });

        expect(res.status).toBe(403); 
        expect(res.body.name).toMatch(/InsufficientRightsError/);
    });

    
    it("update gateway: conflict error", async () => {
         const gatewayRepository=new GatewayRepository();
        await gatewayRepository.createGateway(networkCode,gatewayMac,"name","desc");
    await gatewayRepository.createGateway(networkCode,"g123","name","desc");
    const res = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenAdmin}`)
    .send({
      macAddress: "g123",
      name: "Should Fail",
      description: "conflict error"
    });

        expect(res.status).toBe(409); 
        expect(res.body.name).toMatch(/ConflictError/);
    });

})

describe("GatewayRoutes delete (e2e)", () => {
    let tokenAdmin: string;
  let tokenViewer: string;

  beforeAll(async () => {
    await beforeAllE2e();
    tokenAdmin = generateToken(TEST_USERS.admin);
    tokenViewer = generateToken(TEST_USERS.viewer);
    const networkRepository=new NetworkRepository();
    await networkRepository.createNetwork("net123");
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  const networkCode = "net123";
  const gatewayMac = "abc123";

it("delete gateway", async () => {
        const gatewayRepository=new GatewayRepository();
        await gatewayRepository.createGateway(networkCode,gatewayMac,"name","desc");    
    const res = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(res.status).toBe(204);
  });

  it("delete gateway: network not found", async () => {
  const res = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

 it("delete gateway: gateway not found", async () => {
  const res = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404); 
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("delete gateway: unauthorized", async () => {
    const res = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer faketoken`);

        expect(res.status).toBe(401); 
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("delete gateway: insufficent rights", async () => {
    const res = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
    .set("Authorization", `Bearer ${tokenViewer}`);

        expect(res.status).toBe(403); 
        expect(res.body.name).toMatch(/InsufficientRightsError/);
    });
})