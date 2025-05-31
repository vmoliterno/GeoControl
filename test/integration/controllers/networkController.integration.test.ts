import * as networkController from "@controllers/networkController";
import { NetworkDAO } from "@dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { NetworkRepository } from "@repositories/NetworkRepository";

jest.mock("@repositories/NetworkRepository");

describe("NetworkController integration", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });
  //------------------------------------Get Networks------------------------------------
  it("get Networks: ok", async () => {
    const networkDAO1 = new NetworkDAO();
    networkDAO1.code = "Net01";
    networkDAO1.name = "Network 1";
    networkDAO1.description = "Description of Network 1";
    networkDAO1.gateways = [
      {
        id: 1,
        macAddress: "00:11:22:33:44:55",
        name: "Gateway 1",
        description: "Gateway 1 Description",
        network: networkDAO1,
        sensors: [],
      },
    ];
    const sensorDAO = new SensorDAO();
    sensorDAO.name = "Sensor 1";
    sensorDAO.macAddress = "AA:BB:CC:DD:EE:FF";
    sensorDAO.description = "Sensor 1 Description";
    sensorDAO.variable = "var";
    sensorDAO.unit = "temp";
    networkDAO1.gateways[0].sensors = [sensorDAO];


    const networkDAO2 = new NetworkDAO();
    networkDAO2.code = "Net02";
    networkDAO2.name = "Network 2";
    networkDAO2.description = "Description of Network 2";

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getAllNetworks: jest.fn().mockResolvedValue([networkDAO1, networkDAO2]),
    }));

    const expectedDTOs = [
      {
        code: "Net01",
        name: "Network 1",
        description: "Description of Network 1",
        gateways: [
          {
            macAddress: "00:11:22:33:44:55",
            name: "Gateway 1",
            description: "Gateway 1 Description",
            sensors: [
              {
                name: "Sensor 1",
                macAddress: "AA:BB:CC:DD:EE:FF",
                description: "Sensor 1 Description",
                variable: "var",
                unit: "temp",
              },
            ],
          },
        ],
      },
      {
        code: "Net02",
        name: "Network 2",
        description: "Description of Network 2",
      },
    ];

    const result = await networkController.getAllNetworks();

    expect(result).toEqual(expectedDTOs);
  });

  //--------------------------------------Get Network {code}----------------------------
  it("get Network: ok", async () => {
    const networkDAO = new NetworkDAO();
    networkDAO.code = "Net01";
    networkDAO.name = "Network 1";
    networkDAO.description = "Description of Network 1";
    networkDAO.gateways = [
      {
        id: 1,
        macAddress: "00:11:22:33:44:55",
        name: "Gateway 1",
        description: "Gateway 1 Description",
        network: networkDAO,
        sensors: [],
      },
    ];

    const expectedDTO = {
      code: "Net01",
      name: "Network 1",
      description: "Description of Network 1",
      gateways: [
        {
          macAddress: "00:11:22:33:44:55",
          name: "Gateway 1",
          description: "Gateway 1 Description",
        },
      ],
    };

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(networkDAO),
    }));

    const result = await networkController.getNetworkByCode("Net01");

    expect(result).toEqual(expectedDTO);
  });
  //--------------------------------------Create Network -------------------
  it("create Network: ok", async () => {
    const networkDAO = new NetworkDAO();
    networkDAO.code = "Net01";
    networkDAO.name = "Network 1";
    networkDAO.description = "Description of Network 1";

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      createNetwork: jest.fn().mockResolvedValue(networkDAO),
    }));

    const result = await networkController.createNetwork({
      code: "Net01",
      name: "Network 1",
      description: "Description of Network 1",
    });

    expect(result).toEqual(undefined);
  });
  //--------------------------------------Update Network -------------------
  it("update Network, same code: ok", async () => {
    const networkDAO = new NetworkDAO();
    networkDAO.code = "Net01";
    networkDAO.name = "Network 1";
    networkDAO.description = "Description of Network 1";

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      updateNetwork: jest.fn().mockResolvedValue(networkDAO),
    }));

    const result = await networkController.updateNetwork("Net01", "Net01", "new Network 1", "new Description of Network 1");

    expect(result).toEqual(undefined);
  });

  it("update Network, different code: ok", async () => {
    const networkDAO = new NetworkDAO();
    networkDAO.code = "Net01";
    networkDAO.name = "Network 1";
    networkDAO.description = "Description of Network 1";

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      updateNetwork: jest.fn().mockResolvedValue(networkDAO),
    }));

    const result = await networkController.updateNetwork("Net01", "Net02", "new Network 1", "new Description of Network 1");

    expect(result).toEqual(undefined);
  });

  //--------------------------------------Delete Network -------------------
  it("delete Network: ok", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      deleteNetwork: jest.fn().mockResolvedValue(undefined),
    }));

    const result = await networkController.deleteNetwork("Net01");

    expect(result).toBe(undefined);
  });
});
