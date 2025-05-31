import { SensorRepository } from "@repositories/SensorRepository";
import { SensorDAO } from "@dao/SensorDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockUpdate = jest.fn();
const mockRemove = jest.fn();

jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      save: mockSave,
      update: mockUpdate,
      remove: mockRemove,
    }),
  },
}));

describe("SensorRepository: mocked database", () => {
  const repo = new SensorRepository();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });

  it("create sensor", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";

    const savedSensor = new SensorDAO();
    savedSensor.macAddress = "Sens1";
    savedSensor.name = "TH01";
    savedSensor.description = "External thermometer";
    savedSensor.variable = "temperature";
    savedSensor.unit = "C";
    savedSensor.gateway = sensorGateway;

    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([sensorGateway]);

    mockSave.mockResolvedValue(savedSensor);

    const result = await repo.createSensor(
      "00:11:22:33:00:00",
      "Sens1",
      "TH01",
      "External thermometer",
      "temperature",
      "C"
    );

    expect(result).toBeInstanceOf(SensorDAO);
    expect(result.macAddress).toBe("Sens1");
    expect(result.name).toBe("TH01");
    expect(result.description).toBe("External thermometer");
    expect(result.variable).toBe("temperature");
    expect(result.unit).toBe("C");
    expect(result.gateway.macAddress).toBe("00:11:22:33:00:00");
    expect(mockSave).toHaveBeenCalledWith({
      macAddress: "Sens1",
      name: "TH01",
      description: "External thermometer",
      variable: "temperature",
      unit: "C",
      gateway: sensorGateway,
    });
  });

  it("create sensor with only required field", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";

    const savedSensor = new SensorDAO();
    savedSensor.macAddress = "Sens2";
    savedSensor.gateway = sensorGateway;

    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([sensorGateway]);

    mockSave.mockResolvedValue(savedSensor);

    const result = await repo.createSensor("00:11:22:33:00:00", "Sens2");

    expect(result).toBeInstanceOf(SensorDAO);
    expect(result.macAddress).toBe("Sens2");
    expect(result.name).toBeUndefined();
    expect(result.description).toBeUndefined();
    expect(result.variable).toBeUndefined();
    expect(result.unit).toBeUndefined();
    expect(result.gateway.macAddress).toBe("00:11:22:33:00:00");
    expect(mockSave).toHaveBeenCalledWith({
      macAddress: "Sens2",
      gateway: sensorGateway,
    });
  });

  it("create sensor: sensor conflict", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const existingSensor = new SensorDAO();
    existingSensor.macAddress = "00:11:22:33:44:66";
    existingSensor.name = "TH01";
    existingSensor.description = "External thermometer";
    existingSensor.variable = "temperature";
    existingSensor.unit = "C";
    existingSensor.gateway = sensorGateway;

    mockFind.mockResolvedValue([existingSensor]);

    await expect(
      repo.createSensor(
        "00:11:22:33:00:00",
        "00:11:22:33:44:66",
        "another",
        "another",
        "another",
        "another"
      )
    ).rejects.toThrow(ConflictError);
  });

  it("create sensor: gateway conflict", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const existingSensor = new SensorDAO();
    existingSensor.macAddress = "00:11:22:33:44:66";
    existingSensor.name = "TH01";
    existingSensor.description = "External thermometer";
    existingSensor.variable = "temperature";
    existingSensor.unit = "C";
    existingSensor.gateway = sensorGateway;

    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([sensorGateway]);

    await expect(
      repo.createSensor(
        "00:11:22:33:00:00",
        "00:11:22:33:44:66",
        "another",
        "another",
        "another",
        "another"
      )
    ).rejects.toThrow(ConflictError);
  });
  /*Controllare se è necessario insierire anche il caso in cui la network del gateway non esista*/

  it("create sensor: gateway not exist", async () => {
    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([]);
    mockFind.mockResolvedValueOnce([]);

    await expect(
      repo.createSensor(
        "77:77:77:77:77:77",
        "00:11:22:33:44:66",
        "TH01",
        "External thermometer",
        "temperature",
        "C"
      )
    ).rejects.toThrow(NotFoundError);
  });

  it("get sensor by mac", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const foundSensor = new SensorDAO();
    foundSensor.macAddress = "00:11:22:33:44:66";
    foundSensor.name = "TH01";
    foundSensor.description = "External thermometer";
    foundSensor.variable = "temperature";
    foundSensor.unit = "C";
    foundSensor.gateway = sensorGateway;

    mockFind.mockResolvedValue([foundSensor]);

    const result = await repo.getSensorByMac(
      "00:11:22:33:00:00",
      "00:11:22:33:44:66"
    );
    expect(result).toBe(foundSensor);
    expect(result.macAddress).toBe("00:11:22:33:44:66");
    expect(result.gateway.macAddress).toBe("00:11:22:33:00:00");
    //expect(result.measurments).toHaveLength(1);
    //expect(result.measuremnts[0].createdAt).toBe();
    //expect(result.measurments[0].isOutlier).toBe(false);
    //expect(result.measurments[0].value).toBe(20)
  });

  it("get sensor by mac: sensor not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(
      repo.getSensorByMac("00:11:22:33:00:00", "ghost")
    ).rejects.toThrow(NotFoundError);
  });

  //Capire se è davvero necessario farlo 3 volte e capire come inserire anche la network
  it("get all sensors by gateway", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const sensor1 = new SensorDAO();
    sensor1.macAddress = "00:11:22:33:44:66";
    sensor1.name = "TH01";
    sensor1.description = "External thermometer";
    sensor1.gateway = sensorGateway;
    sensor1.variable = "temperature";
    sensor1.unit = "C";

    const sensor2 = new SensorDAO();
    sensor2.macAddress = "00:11:22:33:55:77";
    sensor2.name = "TH02";
    sensor2.description = "External thermometer";
    sensor2.gateway = sensorGateway;
    sensor2.variable = "temperature";
    sensor2.unit = "C";

    //aggiungere le measurements almeno ad uno dei due

    mockFind.mockResolvedValue([sensor1, sensor2]);

    const result = await repo.getAllSensorsByGateway("00:11:22:33:00:00");
    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(2);
    expect(result[0]).toBeInstanceOf(SensorDAO);
    expect(result[1]).toBeInstanceOf(SensorDAO);
    //expect(result[0].measurements).toBeDefined();
    //expect(result[0].measurements.length).toBe(1);
    //expect(result[0].measurments[0].createdAt).toBe();
    //expect(result[0].measurements[0].isOutlier).toBe(false);
    //expect(result[0].measurements[0].value).toBe(20);
    expect(result[1].measurements).toBeUndefined();
  });

  it("update sensor: different code", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";

    const oldSensor = new SensorDAO();
    oldSensor.id = 1;
    oldSensor.macAddress = "00:11:22:33:44:66";
    oldSensor.name = "TH01";
    oldSensor.description = "External thermometer";
    oldSensor.gateway = sensorGateway;
    oldSensor.variable = "temperature";
    oldSensor.unit = "C";

    mockFind
      .mockResolvedValueOnce([oldSensor])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([]);

    const result = await repo.updateSensor(
      "00:11:22:33:44:66",
      "00:11:22:33:44:55",
      "new name",
      "new description",
      "new variable",
      "new unit"
    );

    expect(mockUpdate).toHaveBeenCalledWith(1, {
      macAddress: "00:11:22:33:44:55",
      name: "new name",
      description: "new description",
      variable: "new variable",
      unit: "new unit",
    });
  });

  it("update sensor: same code", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";

    const oldSensor = new SensorDAO();
    oldSensor.id = 1;
    oldSensor.macAddress = "00:11:22:33:44:66";
    oldSensor.name = "TH01";
    oldSensor.description = "External thermometer";
    oldSensor.gateway = sensorGateway;
    oldSensor.variable = "temperature";
    oldSensor.unit = "C";

    mockFind.mockResolvedValueOnce([oldSensor]).mockResolvedValueOnce([]);

    const result = await repo.updateSensor(
      "00:11:22:33:44:66",
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    );
     expect(mockUpdate).toHaveBeenCalledWith(1, {
      macAddress: "00:11:22:33:44:66",
      name: "TH01",
      description: "External thermometer",
      variable: "temperature",
      unit: "C",
    });
  });
 
    it("update sensor: same code, no other fields", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";

    const oldSensor = new SensorDAO();
    oldSensor.id = 1;
    oldSensor.macAddress = "00:11:22:33:44:66";
    oldSensor.name = "TH01";
    oldSensor.description = "External thermometer";
    oldSensor.gateway = sensorGateway;
    oldSensor.variable = "temperature";
    oldSensor.unit = "C";

    mockFind.mockResolvedValueOnce([oldSensor]).mockResolvedValueOnce([]);

    const result = await repo.updateSensor(
      "00:11:22:33:44:66",
      undefined,
      "new name",
      "new description",
      "new variable",
      "new unit"
    );

    expect(mockUpdate).toHaveBeenCalledWith(1, {
      macAddress: "00:11:22:33:44:66",
      name: "new name",
      description: "new description",
      variable: "new variable",
      unit: "new unit",
    });
  });

  it("update sensor: sensor not found", async () => {
    mockFind.mockResolvedValue([]);
    mockUpdate.mockResolvedValue([]);

    await expect(
      repo.updateSensor(
        "00:11:22:33:44:66",
        "00:11:22:33:44:55",
        "new name",
        "new description",
        "new variable",
        "new unit"
      )
    ).rejects.toThrow(NotFoundError);
  });

  it("update sensor: different code sensor conflict", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const oldSensor = new SensorDAO();
    oldSensor.id = 1;
    oldSensor.macAddress = "00:11:22:33:44:66";
    oldSensor.name = "TH01";
    oldSensor.description = "External thermometer";
    oldSensor.gateway = sensorGateway;
    oldSensor.variable = "temperature";
    oldSensor.unit = "C";

    const existingMacSensor = new SensorDAO();
    existingMacSensor.id = 2;
    existingMacSensor.macAddress = "00:11:22:33:44:55";

    mockFind
      .mockResolvedValueOnce([oldSensor])
      .mockResolvedValueOnce([existingMacSensor]);
    //.mockResolvedValueOnce(undefined);
    await expect(
      repo.updateSensor("00:11:22:33:44:66", "00:11:22:33:44:55")
    ).rejects.toThrow(ConflictError);

    expect(mockFind).toHaveBeenCalledTimes(2);
    expect(mockFind).toHaveBeenCalledWith({
      where: { macAddress: "00:11:22:33:44:66" },
    });
    expect(mockFind).toHaveBeenCalledWith({
      where: { macAddress: "00:11:22:33:44:55" },
    });
  });

  it("update sensor: different code gateway conflict", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const oldSensor = new SensorDAO();
    oldSensor.id = 1;
    oldSensor.macAddress = "00:11:22:33:44:66";
    oldSensor.name = "TH01";
    oldSensor.description = "External thermometer";
    oldSensor.gateway = sensorGateway;
    oldSensor.variable = "temperature";
    oldSensor.unit = "C";

    const existingMacSensor = new SensorDAO();
    existingMacSensor.id = 2;
    existingMacSensor.macAddress = "00:11:22:33:44:55";

    mockFind
      .mockResolvedValueOnce([oldSensor])
      .mockResolvedValueOnce([undefined])
      .mockResolvedValueOnce([sensorGateway]);
    await expect(
      repo.updateSensor("00:11:22:33:44:66", "00:11:22:33:00:00")
    ).rejects.toThrow(ConflictError);

    expect(mockFind).toHaveBeenCalledTimes(3);
    expect(mockFind).toHaveBeenCalledWith({
      where: { macAddress: "00:11:22:33:44:66" },
    });
    expect(mockFind).toHaveBeenCalledWith({
      where: { macAddress: "00:11:22:33:00:00" },
    });
  });

  it("delete sensor", async () => {
    const sensorGateway = new GatewayDAO();
    sensorGateway.macAddress = "00:11:22:33:00:00";
    const sensor = new SensorDAO();
    sensor.id = 1;
    sensor.macAddress = "00:11:22:33:44:66";
    sensor.name = "TH01";
    sensor.description = "External thermometer";
    sensor.gateway = sensorGateway;
    sensor.variable = "temperature";
    sensor.unit = "C";

    mockFind.mockResolvedValue([sensor]);
    mockRemove.mockResolvedValue(undefined);

    await repo.deleteSensor("00:11:22:33:00:00", "00:11:22:33:44:66");

    expect(mockRemove).toHaveBeenCalledWith(sensor);
  });

  it("delete sensor: gateway or sensor not found", async () => {
    mockFind.mockResolvedValue([]);
    await expect(
      repo.deleteSensor("00:11:22:33:00:00", "00:11:22:33:44:66")
    ).rejects.toThrow(NotFoundError);
  });
});
