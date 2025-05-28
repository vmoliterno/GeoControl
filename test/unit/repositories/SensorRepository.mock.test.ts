import { SensorRepository } from "@repositories/SensorRepository";
import { SensorDAO } from "@dao/SensorDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();

jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      save: mockSave,
      remove: mockRemove
    })
  }
}));

describe("SensorRepository: mocked database", () => {
  const repo = new SensorRepository();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("create sensor", async () => {
    mockFind.mockResolvedValue([]);

    const savedSensor = new SensorDAO();
    savedSensor.macAddress = "00:11:22:33:44:66";
    savedSensor.name = "TH01";
    savedSensor.description = "External thermometer";
    savedSensor.variable = "temperature";
    savedSensor.unit = "C";

    mockSave.mockResolvedValue(savedSensor);

    const result = await repo.createSensor("00:11:22:33:44:66", "TH01", "External thermometer", "temperature", "C");

    expect(result).toBeInstanceOf(SensorDAO);
    expect(result.macAddress).toBe("00:11:22:33:44:66");
    expect(result.name).toBe("TH01");
    expect(result.description).toBe("External thermometer");
    expect(result.variable).toBe("temperature");
    expect(result.unit).toBe("C");
    expect(mockSave).toHaveBeenCalledWith({
      macAddress: "00:11:22:33:44:66",
      name: "TH01",
      description: "External thermometer",
      variable: "temperature",
      unit: "C"
    });
  });

  it("create sensor: conflict", async () => {
    const existingSensor = new SensorDAO();
    existingSensor.macAddress = "00:11:22:33:44:66";
    existingSensor.name = "TH01";
    existingSensor.description = "External thermometer";
    existingSensor.variable = "temperature";
    existingSensor.unit = "C";

    mockFind.mockResolvedValue([existingSensor]);

    await expect(
      repo.createSensor("00:11:22:33:44:66", "another", "another", "another", "another")
    ).rejects.toThrow(ConflictError);
  });

  it("get sensor by mac", async () => {
    const foundSensor = new SensorDAO();
    foundSensor.macAddress = "00:11:22:33:44:66";

    mockFind.mockResolvedValue([foundSensor]);

    const result = await repo.getSensorByMac("00:11:22:33:00:00", "00:11:22:33:44:66");
    expect(result).toBe(foundSensor);
    /*Controllare cosa mettere sotto questa riga*/
    expect(result.variable).toBe("temperature");
  });

  it("get sensor by mac: sensor not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.getSensorByMac("00:11:22:33:00:00", "ghost")).rejects.toThrow(
      NotFoundError
    );
  });

  it("get sensor by mac: gateway and sensor not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.getSensorByMac("ghost", "ghost")).rejects.toThrow(
      NotFoundError
    );
  });

  it("get sensor by mac: gateway not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.getSensorByMac("ghost", "00:11:22:33:44:66")).rejects.toThrow(
      NotFoundError
    );
  });

});
