import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { createGatewayDTO, mapGatewayDAOToDTO } from "@services/mapperService";

describe("GatewayService", () => {
  it("Create a GatewayDTO with all fields", () => {
    /*const networkDao=new NetworkDAO();
    networkDao.code="Net01";*/
    const macAddress = "Gate01";
    const name = "Gateway 1";
    const description = "Description of Gateway 1";
    const sensors = [{ id: 1, macAddress: "AA:BB:CC:DD:EE:FF",description: "First sensor", name: "Sensor 1" }];

    const gatewayDTO = createGatewayDTO(macAddress, name, description, sensors);

    expect(gatewayDTO).toEqual({
      macAddress,
      name,
      description,
      sensors,
    });
  });

  it("Create a GatewayDTO with only required fields", () => {
    const macAddress = "Gate02";

    const gatewayDTO = createGatewayDTO(macAddress);

    expect(gatewayDTO).toEqual({
      macAddress,
      name: undefined,
      description: undefined,
      sensors: undefined,
    });
  });

  it("Map GatewayDAOtoDTO with sensors", () => {
     const gatewayDAO = new GatewayDAO();
  gatewayDAO.id = 123;
  gatewayDAO.macAddress = "Gate01";
  gatewayDAO.name = "Gateway 1";
  gatewayDAO.description = "Description of Gateway 1";
  gatewayDAO.sensors = [
    {
      id: 1,
      macAddress: "00:11:22:33:44:55",
      name: "Sensor 1",
      description: "Sensor 1 Description",
      gateway: gatewayDAO,
      measurements: [],
      variable: "variable",
      unit: "unit",
    },
  ];
  const gatewayDTO = mapGatewayDAOToDTO(gatewayDAO);

  expect(gatewayDTO).toEqual({
    macAddress: "Gate01",
    name: "Gateway 1",
    description: "Description of Gateway 1",
    sensors: [
      {
        macAddress: "00:11:22:33:44:55",
        name: "Sensor 1",
        description: "Sensor 1 Description",
        variable: "variable",
        unit: "unit",        
      }
    ]
  });
  });

  it("Map GatewayDAOtoDTO without sensors", () => {
    const networkDao=new NetworkDAO();
    networkDao.code="Net01";
    const gatewayDAO = {
      id: 123,
      macAddress: "Gate04",
      name: "Gateway 4",
      description: "Description of Gateway 4",
      sensors: null,
      network:networkDao
    };

    const gatewayDTO = mapGatewayDAOToDTO(gatewayDAO);

    expect(gatewayDTO).toEqual({
      macAddress: "Gate04",
      name: "Gateway 4",
      description: "Description of Gateway 4",
    });
  });
});
