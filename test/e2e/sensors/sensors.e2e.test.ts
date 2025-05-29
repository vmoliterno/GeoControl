import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { StringMappingType } from "typescript";

describe("Sensor create (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
        tokenAdmin = generateToken(TEST_USERS.admin);
        tokenOperator = generateToken(TEST_USERS.operator);
        tokenViewer = generateToken(TEST_USERS.viewer);
        const networkRepository = new NetworkRepository();
        await networkRepository.createNetwork("net1");
        const gatewayRepository = new GatewayRepository();
        await gatewayRepository.createGateway("net1", "00:11:22:33:00:00");
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    const networkCode = "net1";
    const gatewayMac = "00:11:22:33:00:00";
    const sensorMac = "00:11:22:33:44:66";

    it("create sensor", async () => {
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: sensorMac,
                name: "TH01",
                description: "External thermometer",
                variable: "temperature",
                unit: "C"
            });

        expect(res.status).toBe(201);
    });

    it("create sensor with only required fields", async () => {
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: sensorMac + "1",
            });

        expect(res.status).toBe(201);
    });

    it("create sensor: network not found", async () => {
        const res = await request(app)
            .post(`/api/v1/networks/notExistingNetwork/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No network"
            });

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("create sensor: gateway not found", async () => {
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No gateway"
            });

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("create sensor: unauthorized", async () => {
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer faketoken`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No token"
            });

        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("create sensor: insufficent rights", async () => {
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenViewer}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No sufficient rights"
            });

        expect(res.status).toBe(403);
        expect(res.body.name).toMatch(/InsufficientRightsError/);
    });

    it("create sensor: sensor conflict error", async () => {
        const sensorRepository = new SensorRepository();
        await sensorRepository.createSensor(gatewayMac, "00:11:22:33:44:66", "name", "description", "variable", "unit");
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: sensorMac,
                name: "TH01",
                description: "External thermometer",
                variable: "temperature",
                unit: "C"
            });

        expect(res.status).toBe(409);
        expect(res.body.name).toMatch(/ConflictError/);
    });

    it("create sensor: gateway conflict error", async () => {
        const gatewayRepository = new GatewayRepository();
        await gatewayRepository.createGateway(networkCode, "00:11:22:33:44:66", "name", "description");
        const res = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: sensorMac,
                name: "TH01",
                description: "External thermometer",
                variable: "temperature",
                unit: "C"
            });
        expect(res.status).toBe(409);
        expect(res.body.name).toMatch(/ConflictError/);
    });

})

describe("Sensor get and getAll (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
        tokenAdmin = generateToken(TEST_USERS.admin);
        tokenOperator = generateToken(TEST_USERS.operator);
        tokenViewer = generateToken(TEST_USERS.viewer);
        const networkRepository = new NetworkRepository();
        await networkRepository.createNetwork("net1");
        const gatewayRepository = new GatewayRepository();
        await gatewayRepository.createGateway("net1", "00:11:22:33:00:00");
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    const networkCode = "net1";
    const gatewayMac = "00:11:22:33:00:00";
    const sensorMac = "00:11:22:33:44:66";

    it("get all sensors", async () => {
        const sensorRepository = new SensorRepository();
        await sensorRepository.createSensor(gatewayMac, "00:11:22:33:44:66", "name", "description", "variable", "unit");
        await sensorRepository.createSensor(gatewayMac, "00:11:22:33:44:55", "name", "description", "variable", "unit");
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenViewer}`);

        const sensorMacs = res.body.map((s: any) => s.macAddress).sort();
        expect(res.status).toBe(200);
        expect(sensorMacs).toEqual(["00:11:22:33:44:66", "00:11:22:33:44:55"]);

    });

    it("get all sensors: unauthorized", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer faketoken`)

        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("get all sensors: network not found", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/notExistingNetwork/gateways/${gatewayMac}/sensors`)
            .set("Authorization", `Bearer ${tokenViewer}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get all sensors: gateway not found", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors`)
            .set("Authorization", `Bearer ${tokenViewer}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get sensor", async () => {
        const sensorRepository = new SensorRepository();
        await sensorRepository.createSensor(gatewayMac, sensorMac+"2", "name", "description", "variable", "unit");
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenOperator}`);

        expect(res.status).toBe(200);
        expect(res.body.macAddress).toEqual(sensorMac);
    });

    it("get sensor: network not found", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/notExistingNetwork/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenOperator}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get sensor: gateway not found", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/notExistingNetwork/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenOperator}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get sensor: sensor not found", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/notExistingSensor`)
            .set("Authorization", `Bearer ${tokenOperator}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("get sensor: unauthorized", async () => {
        const res = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer faketoken`);

        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

})

describe("Sensor update (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
        tokenAdmin = generateToken(TEST_USERS.admin);
        tokenOperator = generateToken(TEST_USERS.operator);
        tokenViewer = generateToken(TEST_USERS.viewer);
        const networkRepository = new NetworkRepository();
        await networkRepository.createNetwork("net1");
        const gatewayRepository = new GatewayRepository();
        await gatewayRepository.createGateway("net1", "00:11:22:33:00:00");
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    const networkCode = "net1";
    const gatewayMac = "00:11:22:33:00:00";
    const sensorMac = "00:11:22:33:44:66";

    it("update sensor", async () => {
        const sensorRepository = new SensorRepository();
        await sensorRepository.createSensor(gatewayMac, sensorMac, "name", "description", "variable", "unit");
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "00:11:22:33:44:55",
                name: "new name",
                description: "new description",
                variable: "new variable",
                unit: "new unit"
            });

        expect(res.status).toBe(204);

    });

    it("update sensor same mac", async () => {
        const sensorRepository = new SensorRepository();
        const sensorMac2 = sensorMac + "1";
        await sensorRepository.createSensor(gatewayMac, sensorMac2, "name", "description", "variable", "unit");
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac2}`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                name: " new name",
                description: "new description",
                variable: "new variable",
                unit: "new unit"
            });

        expect(res.status).toBe(204);

    });

    it("update sensor: network not found", async () => {
        const res = await request(app)
            .patch(`/api/v1/networks/notExistingNetwork/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No network"
            });

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("update sensor: gateway not found", async () => {
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No gateway"
            });

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("update sensor: sensor not found", async () => {
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/notExistingSensor`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No gateway"
            });

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("update sensor: unauthorized", async () => {
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer faketoken`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No token"
            });

        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("update sensor: insufficent rights", async () => {
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenViewer}`)
            .send({
                macAddress: "fail",
                name: "Fail",
                description: "No sufficient rights"
            });

        expect(res.status).toBe(403);
        expect(res.body.name).toMatch(/InsufficientRightsError/);
    });


    it("update sensor: sensor conflict error", async () => {
        const sensorRepository = new SensorRepository();
        await sensorRepository.createSensor(gatewayMac, sensorMac, "name", "description", "variable", "unit");
        await sensorRepository.createSensor(gatewayMac, "00:11:22:33:44:551", "name", "description", "variable", "unit");
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "00:11:22:33:44:55",
                name: "Fail",
                description: "conflict error"
            });

        expect(res.status).toBe(409);
        expect(res.body.name).toMatch(/ConflictError/);
    });

    it("update sensor: gateway conflict error", async () => {
        const sensorRepository = new SensorRepository();
        const gatewayRepository = new GatewayRepository();
        await sensorRepository.createSensor(gatewayMac, sensorMac+"1", "name", "desccription", "variable", "unit");
        await gatewayRepository.createGateway(networkCode, "00:11:22:33:44:55", "name", "desccription");
        const res = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`)
            .send({
                macAddress: "00:11:22:33:44:55",
                name: "Fail",
                description: "conflict error"
            });

        expect(res.status).toBe(409);
        expect(res.body.name).toMatch(/ConflictError/);
    });

})

describe("Sensor delete (e2e)", () => {
    let tokenAdmin: string;
    let tokenOperator: string;
    let tokenViewer: string;

    beforeAll(async () => {
        await beforeAllE2e();
        tokenAdmin = generateToken(TEST_USERS.admin);
        tokenOperator = generateToken(TEST_USERS.operator);
        tokenViewer = generateToken(TEST_USERS.viewer);
        const networkRepository = new NetworkRepository();
        await networkRepository.createNetwork("net1");
        const gatewayRepository = new GatewayRepository();
        await gatewayRepository.createGateway("net1", "00:11:22:33:00:00");
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    const networkCode = "net1";
    const gatewayMac = "00:11:22:33:00:00";
    const sensorMac = "00:11:22:33:44:66";

    it("delete sensor", async () => {
        const sensorRepository = new SensorRepository();
        await sensorRepository.createSensor(gatewayMac, sensorMac, "name", "description", "variable", "unit");
        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(204);
    });

    it("delete sensor: network not found", async () => {
        const res = await request(app)
            .delete(`/api/v1/networks/notExistingNetwork/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("delete sensor: gateway not found", async () => {
        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("delete gateway: gateway not found", async () => {
        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/notExistingSensor`)
            .set("Authorization", `Bearer ${tokenAdmin}`);

        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);
    });

    it("delete sensor: unauthorized", async () => {
        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer faketoken`);

        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/UnauthorizedError/);
    });

    it("delete sensor: insufficent rights", async () => {
        const res = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}`)
            .set("Authorization", `Bearer ${tokenViewer}`);

        expect(res.status).toBe(403);
        expect(res.body.name).toMatch(/InsufficientRightsError/);
    });

})