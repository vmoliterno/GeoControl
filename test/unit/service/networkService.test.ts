import { NetworkDAO } from "@models/dao/NetworkDAO";
import { Gateway as GatewayDTO } from "@models/dto/Gateway";
import { createNetworkDTO, mapNetworkDAOToDTO } from "@services/mapperService";
import { mock } from "node:test";

const mockMap = jest.fn();

jest.mock("@services/mapperService", () => ({
  ...jest.requireActual("@services/mapperService"),
  mapGatewayDAOToDTO: jest.fn((networkDAO) => {
    return {
      code: networkDAO.code,
      name: networkDAO.name,
      description: networkDAO.description,
      gateways: networkDAO.gateways,
    };
  }),
}));

describe("NetworkService", () => {
  it("Create a NetworkDTO with all fields", () => {
    const code = "Net01";
    const name = "Network 1";
    const description = "Description of Network 1";
    const gateways = [{ id: 1, name: "Gateway 1" }];

    const networkDTO = createNetworkDTO(code, name, description, gateways);

    expect(networkDTO).toEqual({
      code,
      name,
      description,
      gateways,
    });
  });

  it("Create a NetworkDTO with only required fields", () => {
    const code = "Net02";

    const networkDTO = createNetworkDTO(code);

    expect(networkDTO).toEqual({
      code,
      name: undefined,
      description: undefined,
      gateways: undefined,
    });
  });

  it("Map NetworkDAOtoDTO with gateways", () => {
    const networkDAO = new NetworkDAO();

    networkDAO.id = 123;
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

    const networkDTO = mapNetworkDAOToDTO(networkDAO);

    expect(networkDTO).toEqual({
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
    });
  });

  it("Map NetworkDAOtoDTO without gateways", () => {
    const networkDAO = {
      id: 123,
      code: "Net04",
      name: "Network 4",
      description: "Description of Network 4",
      gateways: [],
    };

    const networkDTO = mapNetworkDAOToDTO(networkDAO);

    expect(networkDTO).toEqual({
      code: "Net04",
      name: "Network 4",
      description: "Description of Network 4",
      gateways: undefined,
    });
  });
});
