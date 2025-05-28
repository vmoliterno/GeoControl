import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService"
import * as sensorController from "@controllers/sensorController";
import { Sensor as SensorDTO } from "@dto/Sensor";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { UserType } from "@models/UserType";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";


jest.mock("@services/authService");
jest.mock("@controllers/sensorController");


describe("SensorRoutes integration", () => {
  const token = "Bearer faketoken";
  const networkCode = "net1";
  const gatewayMacAddress = "00:11:22:33:00:00";
  const sensorMac = "00:11:22:33:44:66";

  afterEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });


  //--------------------------------------GET /api/v1/networks/net1/gateways/00:11:22:33:00:00/sensors--------------------------------------
  it("get all sensors: no sensor found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockResolvedValue([]);


    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
  });


  it("get all sensor", async () => {
    const mockSensors: SensorDTO[] = [
        {
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C"
        },
        {
            macAddress: "00:11:22:33:44:55",
            name: "TH02",
            description: "External thermometer",
            variable: "temperature",
            unit: "C",
           // measurments: [{crearedAt}]
        }
    ];


    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockResolvedValue(
      mockSensors
    );


    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
      .set("Authorization", token);


    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensors);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
  });


  it("get all sensors: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });


    const response = await request(app)
      .get("/api/v1/networks/net1/gateways/00:11:22:33:00:00/sensors")
      .set("Authorization", "Bearer invalid");


    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(sensorController.getAllSensors).not.toHaveBeenCalled();
  });

  it("get all sensors: 404 Network not found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
        throw new NotFoundError("Network not found");
    });


    const response = await request(app)
        .get(`/api/v1/networks/NotExistingNetwork/gateways/${gatewayMacAddress}/sensors`)
        .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
    });

    it("get all sensors: 404 Gateway Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
        throw new NotFoundError("Network not found");
    });


    const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors`)
        .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Gateway not found/);
    expect(sensorController.getAllSensors).toHaveBeenCalled();
    });

    it("get all sensors: 500 Internal Server Error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
            throw new Error("Internal Server Error");
        });


        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
            .set("Authorization", token);


        expect(response.status).toBe(500);
        expect(response.body.message).toMatch(/Internal Server Error/);
        expect(sensorController.getAllSensors).not.toHaveBeenCalled();
        });


  //--------------------------------------GET /api/v1/networks/net1/gateways/00:11:22:33:00:00/sensors/:sensorMac--------------------------------------
  it("get sensor by mac", async () => {
    const mockSensor: SensorDTO = {
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C",
            //aggiungere measurements
    };


    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockResolvedValue(
      mockSensor
    );


    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token);


    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockSensor);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(sensorController.getSensor).toHaveBeenCalledWith(sensorMac);
  });

  it("get sensor by mac: 401 UnauthorizedError",async()=>{
        (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new UnauthorizedError("Unauthorized: token invalid");
        });
   
        const response = await request(app)
          .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
          .set("Authorization", "Bearer invalid");
   
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
        expect(sensorController.getSensor).not.toHaveBeenCalled();
  });


  it("get sensor by mac: 404 Network Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network not found");
    });
    const response = await request(app)
      .get(`/api/v1/networks/notExisting/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(response.body.message).toMatch(/Network not found/);
    //expect(sensorController.getSensor).toHaveBeenCalledWith("Net01");
    expect(sensorController.getSensor).toThrow(NotFoundError);
  });


  it("get sensor by mac: 404 Getaway Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Gateway not found");
    });
    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors/${sensorMac}`)
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(response.body.message).toMatch(/Gateway not found/);
    //expect(sensorController.getSensor).toHaveBeenCalledWith("Net01");
    expect(sensorController.getSensor).toThrow(NotFoundError);
  });

  it("get sensor by mac: 404 Sensor Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.getSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Sensor not found");
    });
    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/notExistingSensor`)
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(response.body.message).toMatch(/Sensor not found/);
    //expect(sensorController.getSensor).toHaveBeenCalledWith("Net01");
    expect(sensorController.getSensor).toThrow(NotFoundError);
  });


  //--------------------------------------POST /api/v1/networks/net1/gateways/00:11:22:33:00:00/sensors--------------------------------------
  it("create sensor", async () => {
    const mockSensor: SensorDTO = {
      macAddress: "00:11:22:33:44:66",
      name: "TH01",
      description: "External thermometer",
      variable: "temperature",
      unit: "C",
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
      .set("Authorization", token)
      .send(mockSensor);


    expect(response.status).toBe(201);
    expect(response.body).toEqual({});
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.createSensor).toHaveBeenCalledWith(mockSensor);
  });


  it("create sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
      .set("Authorization", "Bearer invalid")
      .send({ macAddress: "1", name: "HUM1" });


    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(sensorController.createSensor).not.toHaveBeenCalled();
  });


  it("create sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });


    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
      .set("Authorization", token)
      .send({ code: "1"});


    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
    expect(sensorController.createSensor).not.toHaveBeenCalled();
  });


  it("create sensor: 409 ConflictError", async () => {
    const existingSensor: SensorDTO = {
      macAddress: "00:11:22:33:44:66",
      name: "Existing Sensor",
      description: "Existing Test Sensor",
      variable: "humidity",
      unit: "%",
      //measurments: [{ createdAt: "2025...", value: 23 }],
    };


    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.createSensor as jest.Mock).mockImplementation(() => {
      throw new ConflictError("Sensor with this macAddress already exists");
    });


    const response = await request(app)
      .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors`)
      .set("Authorization", token)
      .send(existingSensor);
    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/already exists/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);


    expect(sensorController.createSensor).toHaveBeenCalledWith(existingSensor);
  });

  //--------------------------------------PATCH /api/v1/networks/`/api/v1/networks/net1/gateways/00:11:22:33:00:00/sensors/:sensorMac`--------------------------------------
  it("update sensor", async () => {
    const mockSensor: SensorDTO = {
      macAddress: "00:11:22:33:44:55",
      name: "new name",
      description: "new description",
      variable: "new variable",
      unit: "new unit",
      //measurments: [{}]
    };


    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockResolvedValue(undefined);


    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token)
      .send(mockSensor);


    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith(
      "00:11:22:33:44:55",
      mockSensor.macAddress,
      mockSensor.name,
      mockSensor.description,
      mockSensor.variable,
      mockSensor.unit
    );
  });


  it("update sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", "Bearer invalid")
      .send({ decription:"Updating sensor 1 description" });


    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(sensorController.updateSensor).not.toHaveBeenCalled();
  });


  it("update sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });


    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token)
      .send({ description: "Updating sensor 1 description" });


    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
    expect(sensorController.updateSensor).not.toHaveBeenCalled();
  });


  it("update network: 404 Network Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network Not Found");
    });

    const response = await request(app)
      .patch(`/api/v1/networks/notExistingNetwork/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token)
      .send({ description: "Updating sensor 1 description" });


    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith(
      "00:11:22:33:44:66",
      undefined,
      undefined,
      "Updating sensor 1 description",
      undefined,
      undefined,
    );
  });

  it("update network: 404 Gateway Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Gateway Not Found");
    });

    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/notExistingGateway/sensors/${sensorMac}`)
      .set("Authorization", token)
      .send({ description: "Updating sensor 1 description" });


    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Gateway not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith(
      "00:11:22:33:44:66",
      undefined,
      undefined,
      "Updating sensor 1 description",
      undefined,
      undefined,
    );
  });

  it("update network: 404 Sensor Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Sensor Not Found");
    });

    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/notExistingSensor`)
      .set("Authorization", token)
      .send({ description: "Updating sensor 1 description" });


    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Sensor not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith(
      "00:11:22:33:44:66",
      undefined,
      undefined,
      "Updating sensor 1 description",
      undefined,
      undefined,
    );
  });

  it("update sensor: 409 ConflictError", async () => {
    const existingSensor: SensorDTO = {
      macAddress: "00:11:22:33:44:66",
      name: "existing sensor",
      description: "existing test sensor",
      variable: "existing sensor varible",
      unit: "existing sensor unit"
      //measurments: [{}],
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
      throw new ConflictError("Sensor with this macAddress already exists");
    });
    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token)
      .send(existingSensor);
    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/already exists/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.updateSensor).toHaveBeenCalledWith(
      "00:11:22:33:44:66",
      existingSensor.macAddress,
      existingSensor.name,
      existingSensor.description,
      existingSensor.variable,
      existingSensor.unit
    );
  });


  //--------------------------------------DELETE /api/v1/networks/:code--------------------------------------
  it("delete sensor", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.deleteSensor as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.deleteSensor).toHaveBeenCalledWith("00:11:22:33:44:66");
  });


  it("delete sensor: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", "Bearer invalid");


    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(sensorController.deleteSensor).not.toHaveBeenCalled();
  });


  it("delete sensor: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });


    const response = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token);


    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
    expect(sensorController.deleteSensor).not.toHaveBeenCalled();
  });


  it("delete sensor: 404 Network Not Found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (sensorController.deleteSensor as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network not found");
    });

    const response = await request(app)
      .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMacAddress}/sensors/${sensorMac}`)
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(sensorController.deleteSensor).toHaveBeenCalledWith("00:11:22:33:44:66");
  });
});



