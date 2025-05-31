import { GatewayRepository } from "@repositories/GatewayRepository";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import { SensorDAO } from "@models/dao/SensorDAO";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockUpdate = jest.fn();
const mockRemove = jest.fn();

jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: jest.fn(() => ({
      find: mockFind,
      save: mockSave,
      update: mockUpdate,
      remove: mockRemove,
    })),
  },
}));

describe("GatewayRepository: mocked DB", () => {
  const repo = new GatewayRepository();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("createGateway: should create and return a new gateway", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const savedGateway = new GatewayDAO();
    savedGateway.macAddress = "abc";
    savedGateway.name = "name";
    savedGateway.description = "desc";
    savedGateway.network = fakeNetwork;

    mockFind
      .mockImplementationOnce(() => Promise.resolve([fakeNetwork])) // find network
      .mockImplementationOnce(() => Promise.resolve([])) // find existing gateway
      .mockImplementationOnce(() => Promise.resolve([])); // find existing sensor
    mockSave.mockResolvedValue(savedGateway);

    const result = await repo.createGateway("net123", "abc", "name", "desc");

    expect(result).toBeInstanceOf(GatewayDAO);
    expect(result.macAddress).toBe("abc");
    expect(result.description).toBe("desc");
    expect(result.name).toBe("name");
    expect(result.network.code).toBe("net123");
    expect(mockSave).toHaveBeenCalledWith({
      macAddress: "abc",
      description: "desc",
      name: "name",
      network: fakeNetwork,
    });
  });

  it("createGateway: should create and return a new gateway (without name and description)", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const savedGateway = new GatewayDAO();
    savedGateway.macAddress = "abc";
    savedGateway.network = fakeNetwork;

    mockFind
      .mockImplementationOnce(() => Promise.resolve([fakeNetwork])) // find network
      .mockImplementationOnce(() => Promise.resolve([])) // find existing gateway
      .mockImplementationOnce(() => Promise.resolve([])); // find existing sensor
    mockSave.mockResolvedValue(savedGateway);

    const result = await repo.createGateway("net123", "abc");

    expect(result).toBeInstanceOf(GatewayDAO);
    expect(result.macAddress).toBe("abc");
    expect(result.description).toBeUndefined();
    expect(result.name).toBeUndefined();
    expect(result.network.code).toBe("net123");
    expect(mockSave).toHaveBeenCalledWith({
      macAddress: "abc",
      network: fakeNetwork,
    });
  });

  it("createGateway: should throw if network does not exist", async () => {
    mockFind.mockImplementationOnce(() => Promise.resolve([])); // no network

    await expect(
      repo.createGateway("net11", "mac", "name", "desc")
    ).rejects.toThrow(NotFoundError);
  });

  it("createGateway: should throw if gateway already exists", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";
    const savedGateway = new GatewayDAO();
    savedGateway.macAddress = "abc";
    savedGateway.name = "name";
    savedGateway.description = "desc";
    savedGateway.network = fakeNetwork;

    mockFind.mockResolvedValue([savedGateway]);

    await expect(
      repo.createGateway("net123", "abc", "name", "desc")
    ).rejects.toThrow(ConflictError);
  });

  it("createGateway: should throw if sensor with same macAddress already exists", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";
    const savedGateway = new GatewayDAO();
    savedGateway.macAddress = "abc";
    savedGateway.name = "name";
    savedGateway.description = "desc";
    savedGateway.network = fakeNetwork;

    const fakeSensor = new SensorDAO();
    fakeSensor.macAddress = "abc";

    //mockFind.mockResolvedValue([savedGateway]);
    mockFind
      .mockImplementationOnce(() => Promise.resolve([fakeNetwork])) // find network
      .mockImplementationOnce(() => Promise.resolve([])) // find existing gateway
      .mockImplementationOnce(() => Promise.resolve([fakeSensor])); // find existing sensor

    await expect(
      repo.createGateway("net123", "abc", "name", "desc")
    ).rejects.toThrow(ConflictError);
  });

  it("getAllGatewaysByNetwork: should return list of gateways", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";
    const gw1 = new GatewayDAO();
    gw1.macAddress = "abc";
    gw1.name = "name1";
    gw1.description = "desc1";
    gw1.network = fakeNetwork;
    const gw2 = new GatewayDAO();
    gw2.macAddress = "def";
    gw2.name = "name2";
    gw2.description = "desc2";
    gw2.network = fakeNetwork;

    const sensor1 = new SensorDAO();
    sensor1.gateway = gw1;
    sensor1.macAddress = "1";
    sensor1.description = "desc";
    sensor1.name = "sensor1";
    sensor1.unit = "unit";
    sensor1.variable = "variable";

    gw1.sensors = [sensor1];

    mockFind.mockResolvedValue([gw1, gw2]);

    const result = await repo.getAllGatewaysByNetwork("net123");

    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(2);
    expect(result[0]).toBeInstanceOf(GatewayDAO);
    expect(result[1]).toBeInstanceOf(GatewayDAO);
    expect(result[0].sensors).toBeDefined();
    expect(result[0].sensors.length).toBe(1);
    expect(result[0].sensors[0].macAddress).toBe("1");
    expect(result[0].sensors[0].description).toBe("desc");
    expect(result[0].sensors[0].name).toBe("sensor1");
    expect(result[0].sensors[0].unit).toBe("unit");
    expect(result[0].sensors[0].variable).toBe("variable");
    expect(result[1].sensors).toBeUndefined();
  });

  // il throw not found è generato dal controller
  /*it("getAllGatewaysByNetwork: should throw if network doesn't exist", async () => {
    mockFind.mockImplementationOnce(() => Promise.resolve([])); // no network

    await expect(repo.getAllGatewaysByNetwork("net11"))
      .rejects.toThrow(NotFoundError);
  });*/

  it("getGatewayByMac: should return a gateway", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const gateway = new GatewayDAO();
    gateway.macAddress = "abc";
    gateway.name = "name";
    gateway.description = "desc";
    gateway.network = fakeNetwork;

    const sensor = new SensorDAO();
    sensor.macAddress = "sensor123";
    sensor.name = "sensor";
    sensor.description = "desc";
    sensor.unit = "unit";
    sensor.variable = "variable";
    sensor.gateway = gateway;

    gateway.sensors = [sensor];

    mockFind.mockResolvedValue([gateway]);

    const result = await repo.getGatewayByMac("net123", "abc");

    expect(result).toBeInstanceOf(GatewayDAO);
    expect(result.macAddress).toBe("abc");
    expect(result.network.code).toBe("net123");
    expect(result.sensors).toHaveLength(1);
    expect(result.sensors[0].macAddress).toBe("sensor123");
    expect(result.sensors[0].name).toBe("sensor");
  });

  it("getGatewayByMac: should throw NotFoundError if gateway or network not found", async () => {
    mockFind.mockResolvedValue([]); // simulate not found
    await expect(repo.getGatewayByMac("net123", "missing-mac")).rejects.toThrow(
      NotFoundError
    );
  });

  //non serve che faccio not found due volte perche tanto e uguale

  it("updateGateway: should update and return the updated gateway", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const originalGateway = new GatewayDAO();
    originalGateway.id = 1;
    originalGateway.macAddress = "old-mac";
    originalGateway.name = "Old Name";
    originalGateway.description = "Old Desc";
    originalGateway.network = fakeNetwork;

    const fakeSensor = new SensorDAO();
    fakeSensor.gateway = originalGateway;
    fakeSensor.macAddress = "1234";
    fakeSensor.name = "fakeSensor";
    originalGateway.sensors = [fakeSensor];

    mockFind
      .mockResolvedValueOnce([originalGateway]) // getGatewayByMac
      .mockResolvedValueOnce([]) // check if new MAC already exists
      .mockResolvedValueOnce([]);

    const result = await repo.updateGateway(
      "net123",
      "old-mac",
      "new-mac",
      "New Name",
      "New Desc"
    );

    expect(mockUpdate).toHaveBeenCalledWith(1, {
      macAddress: "new-mac",
      name: "New Name",
      description: "New Desc",
    });

    expect(result.macAddress).toBe("new-mac");
    expect(result.name).toBe("New Name");
    expect(result.description).toBe("New Desc");
    expect(result.sensors).toHaveLength(1);
    expect(result.sensors[0].macAddress).toBe("1234");
    expect(result.sensors[0].name).toBe("fakeSensor");
  });

  it("updateGateway: should update name and description only", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const gateway = new GatewayDAO();
    gateway.id = 1;
    gateway.macAddress = "mac";
    gateway.name = "oldName";
    gateway.description = "oldDesc";
    gateway.network = fakeNetwork;

    mockFind.mockResolvedValueOnce([gateway]); // getGatewayByMac
    mockUpdate.mockResolvedValue({}); // dummy update result

    const result = await repo.updateGateway("net123", "mac", undefined);

    expect(result.name).toBe("oldName");
    expect(result.description).toBe("oldDesc");
    expect(result.macAddress).toBe("mac"); // unchanged
  });

  it("updateGateway: should throw NotFoundError if gateway not found", async () => {
    mockFind.mockResolvedValueOnce([]); // getGatewayByMac → non trova nulla
    await expect(
      repo.updateGateway("net123", "not-found-mac", "new", "n", "d")
    ).rejects.toThrow(NotFoundError);
  });

  it("updateGateway: should should throw ConflictError if new macAddress already exists", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const originalGateway = new GatewayDAO();
    originalGateway.id = 1;
    originalGateway.macAddress = "old-mac";
    originalGateway.name = "Old Name";
    originalGateway.description = "Old Desc";
    originalGateway.network = fakeNetwork;

    const fakeSensor = new SensorDAO();
    fakeSensor.gateway = originalGateway;
    fakeSensor.macAddress = "1234";
    fakeSensor.name = "fakeSensor";
    originalGateway.sensors = [fakeSensor];

    mockFind
      .mockResolvedValueOnce([originalGateway]) // getGatewayByMac
      .mockResolvedValueOnce([new GatewayDAO()]); // check if new MAC already exists

    await expect(
      repo.updateGateway(
        "net123",
        "old-mac",
        "existing-mac",
        "Updated",
        "Updated Desc"
      )
    ).rejects.toThrow(ConflictError);
  });

  it("updateGateway: should should throw ConflictError if new macAddress already exists", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const originalGateway = new GatewayDAO();
    originalGateway.id = 1;
    originalGateway.macAddress = "old-mac";
    originalGateway.name = "Old Name";
    originalGateway.description = "Old Desc";
    originalGateway.network = fakeNetwork;

    const fakeSensor = new SensorDAO();
    fakeSensor.gateway = originalGateway;
    fakeSensor.macAddress = "existing-mac";
    fakeSensor.name = "fakeSensor";
    originalGateway.sensors = [fakeSensor];

    mockFind
      .mockResolvedValueOnce([originalGateway]) // getGatewayByMac
      .mockResolvedValueOnce([]) // check if new MAC already exists
      .mockResolvedValueOnce([fakeSensor]);

    await expect(
      repo.updateGateway(
        "net123",
        "old-mac",
        "existing-mac",
        "Updated",
        "Updated Desc"
      )
    ).rejects.toThrow(ConflictError);
  });

  it("deleteGateway: should delete existing gateway", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const gateway = new GatewayDAO();
    gateway.id = 1;
    gateway.macAddress = "abc";
    gateway.network = fakeNetwork;

    // getGatewayByMac → trova il gateway
    mockFind.mockResolvedValueOnce([gateway]);

    await repo.deleteGateway("net123", "abc");

    expect(mockRemove).toHaveBeenCalledWith(gateway);
  });

  it("deleteGateway: should throw if gateway not found", async () => {
    // getGatewayByMac → non trova nulla
    mockFind.mockResolvedValueOnce([]);

    await expect(repo.deleteGateway("net123", "notfound-mac")).rejects.toThrow(
      NotFoundError
    );
  });
});
