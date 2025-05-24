import { NetworkRepository } from "@repositories/NetworkRepository";
import { NetworkDAO } from "@dao/NetworkDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();
const mockUpdate = jest.fn();
const mockFindOne = jest.fn();

jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      findOne: mockFindOne,
      save: mockSave,
      remove: mockRemove,
      update: mockUpdate,
    }),
  },
}));

describe("NetworkRepository: mocked database", () => {
  const repo = new NetworkRepository();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });
  it("getAllNetworks: success", async () => {
    const networks = [
      { code: "Net01", name: "N1", description: "Desc1" },
      { code: "Net02", name: "N2", description: "Desc2" },
    ];

    mockFind.mockResolvedValue(networks);

    const result = await repo.getAllNetworks();

    expect(result).toBe(networks);
    expect(mockFind).toHaveBeenCalled();
  });

  it("getAllNetworks, no networks: success", async () => {
    const networks = [];

    mockFind.mockResolvedValue(networks);

    const result = await repo.getAllNetworks();

    expect(result).toBe(networks);
    expect(mockFind).toHaveBeenCalled();
  });

  it("create network: success", async () => {
    mockFind.mockResolvedValue([]);

    const savedNetwork = new NetworkDAO();
    savedNetwork.code = "Net01";
    savedNetwork.name = "Network 1";
    savedNetwork.description = "Test Network";

    mockSave.mockResolvedValue(savedNetwork);

    const result = await repo.createNetwork(
      "Net01",
      "Network 1",
      "Test Network"
    );

    expect(result).toBeInstanceOf(NetworkDAO);
    expect(result.code).toBe("Net01");
    expect(result.name).toBe("Network 1");
    expect(result.description).toBe("Test Network");

    expect(mockSave).toHaveBeenCalledWith({
      code: "Net01",
      name: "Network 1",
      description: "Test Network",
      gateways: undefined,
    });
  });

  it("create network: conflict -> code in use", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "Net01";

    mockFind.mockResolvedValue([existingNetwork]);

    await expect(
      repo.createNetwork("Net01", "Network 1", "Test Network")
    ).rejects.toThrow(ConflictError);
  });

  it("get network by code: success", async () => {
    const foundNetwork = new NetworkDAO();
    foundNetwork.code = "Net01";
    foundNetwork.name = "Network 1";
    foundNetwork.description = "Test Network";

    mockFind.mockResolvedValue([foundNetwork]);

    const result = await repo.getNetworkByCode("Net01");
    expect(result).toBe(foundNetwork);
    expect(result.code).toBe("Net01");
  });

  it("get network by code: not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.getNetworkByCode("Net02")).rejects.toThrow(NotFoundError);
  });

  it("update network, same code: success", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.id = 1;
    existingNetwork.code = "Net01";
    existingNetwork.name = "Old Name";
    existingNetwork.description = "Old Description";

    mockFind.mockResolvedValue([existingNetwork]);
    mockUpdate.mockResolvedValue(undefined);

    await repo.updateNetwork("Net01", "Net01", "New Name", "New Description");

    expect(mockUpdate).toHaveBeenCalledWith(1, {
      code: "Net01",
      name: "New Name",
      description: "New Description",
    });
  });

  it("update network: not found", async () => {
    mockFind.mockResolvedValue([]);
    mockUpdate.mockResolvedValue(undefined);

    await expect(
      repo.updateNetwork("Net01", "Updated Network", "Updated Description")
    ).rejects.toThrow(NotFoundError);
  });

  it("update network, different code: success", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.id = 1;
    existingNetwork.code = "Net01";
    existingNetwork.name = "Old Network name";
    existingNetwork.description = "Old Description";

    mockFind.mockResolvedValue([existingNetwork]);
    mockUpdate.mockResolvedValue(undefined);

    await repo.updateNetwork(
      "Net01",
      "NewNetCode",
      "New Name",
      "New Description"
    );

    expect(mockUpdate).toHaveBeenCalledWith(1, {
      code: "NewNetCode",
      name: "New Name",
      description: "New Description",
    });
  });

  it("update network, different code: conflict -> code in use", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.id = 1;
    existingNetwork.code = "Net01";

    const conflictingNetwork = new NetworkDAO();
    conflictingNetwork.id = 2;
    conflictingNetwork.code = "NewNetCode";

    mockFind
      .mockResolvedValueOnce([existingNetwork])
      .mockResolvedValueOnce([conflictingNetwork]);

    await expect(repo.updateNetwork("NET01", "NewNetCode")).rejects.toThrow(
      ConflictError
    );

    expect(mockFind).toHaveBeenCalledTimes(2);
    expect(mockFind).toHaveBeenCalledWith({ where: { code: "NET01" } });
    expect(mockFind).toHaveBeenCalledWith({ where: { code: "DUPLICATE" } });
  });

  it("delete network: success", async () => {
    const network = new NetworkDAO();
    network.id = 1;
    network.code = "Net01";

    mockFind.mockResolvedValue([network]);
    mockRemove.mockResolvedValue(undefined);

    await repo.deleteNetwork("Net01");

    expect(mockRemove).toHaveBeenCalledWith(network);
  });

  it("delete network: not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.deleteNetwork("Net02")).rejects.toThrow(NotFoundError);
  });
});
