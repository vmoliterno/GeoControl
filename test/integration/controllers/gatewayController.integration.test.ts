import * as gatewayController from "@controllers/gatewayController";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayDAO } from "@dao/GatewayDAO";
import { NetworkDAO } from "@dao/NetworkDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

jest.mock("@repositories/GatewayRepository");
jest.mock("@repositories/NetworkRepository");

describe("GatewayController Integration (mocked repositories)", () => {
  it("getGateway: should return mapped gateway DTO", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const fakeGateway = new GatewayDAO();
    fakeGateway.macAddress = "abc";
    fakeGateway.name = "Gateway Test";
    fakeGateway.description = "Test Desc";
    fakeGateway.network = fakeNetwork;

    const fakeSensor=new SensorDAO();
    fakeSensor.macAddress="def";
    fakeSensor.gateway=fakeGateway;
    fakeSensor.name="sensorName";
    fakeSensor.unit="unit";
    fakeSensor.description="description";

    fakeGateway.sensors=[fakeSensor];

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
    }));

    (GatewayRepository as jest.Mock).mockImplementation(() => ({
      getGatewayByMac: jest.fn().mockResolvedValue(fakeGateway)
    }));

    const result = await gatewayController.getGateway("net123", "abc");

    expect(result).toEqual({
      macAddress: "abc",
      name: "Gateway Test",
      description: "Test Desc",
      sensors: [
    {
      macAddress: "def",
      name: "sensorName",
      unit: "unit",
      description: "description"
    }
  ]
    });
    expect(result.sensors[0].macAddress).toBe("def");
  });

  it("getGateway: should throw error if network not found", async () => {
  (NetworkRepository as jest.Mock).mockImplementation(() => ({
    getNetworkByCode: jest.fn((code: string)=>{
        console.log("mock getNetByCode ",code);
        throw new NotFoundError(`Network with code '${code}' not found`);
    })
  }));

  await expect(
        gatewayController.getGateway("net123", "abc")
    ).rejects.toThrow(NotFoundError);
    });

     it("getGateway: should throw error if gateway not found", async () => {
        const fakeNetwork = new NetworkDAO();
        fakeNetwork.code = "net123";
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac:  jest.fn((networkCode: string, gatewayMac:string)=>{
                console.log("mock getNetByCode ",networkCode);
                throw new NotFoundError(`Gateway with mac '${gatewayMac}' not found`);
            })
        }));

  await expect(
        gatewayController.getGateway("net123", "abc")
    ).rejects.toThrow(NotFoundError);
    });

     it("getAllGatewaysByNetwork: should return an array of mapped gateway DTO", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const fakeGateway1 = new GatewayDAO();
    fakeGateway1.macAddress = "abc";
    fakeGateway1.name = "Gateway Test";
    fakeGateway1.description = "Test Desc";
    fakeGateway1.network = fakeNetwork;

    const fakeGateway2 = new GatewayDAO();
    fakeGateway2.macAddress = "ghi";
    fakeGateway2.name = "Gateway Test2";
    fakeGateway2.description = "Test Desc2";
    fakeGateway2.network = fakeNetwork;

    const fakeSensor=new SensorDAO();
    fakeSensor.macAddress="def";
    fakeSensor.gateway=fakeGateway1;
    fakeSensor.name="sensorName";
    fakeSensor.unit="unit";
    fakeSensor.description="description";

    fakeGateway1.sensors=[fakeSensor];

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
    }));

    (GatewayRepository as jest.Mock).mockImplementation(() => ({
      getAllGatewaysByNetwork: jest.fn().mockResolvedValue([fakeGateway1,fakeGateway2])
    }));

    const result = await gatewayController.getAllGatewaysByNetwork("net123");

    expect(result).toEqual([{
      macAddress: "abc",
      name: "Gateway Test",
      description: "Test Desc",
      sensors: [
    {
      macAddress: "def",
      name: "sensorName",
      unit: "unit",
      description: "description"
    }
  ]
    },
    {
      macAddress: "ghi",
      name: "Gateway Test2",
      description: "Test Desc2",
    }
]);
    expect(result[0].sensors[0].macAddress).toBe("def");
  });

  it("getAllGatewaysByNetwork: should throw error if network not found", async () => {
  (NetworkRepository as jest.Mock).mockImplementation(() => ({
    getNetworkByCode: jest.fn((code: string)=>{
        console.log("mock getNetByCode ",code);
        throw new NotFoundError(`Network with code '${code}' not found`);
    })
  }));

  await expect(
        gatewayController.getAllGatewaysByNetwork("net123")
    ).rejects.toThrow(NotFoundError);
    });

    it("createGateway: should create and return the gateway", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const gatewayInput = {
        macAddress: "abc",
        name: "Gateway Test",
        description: "Test Desc"
    };

    const savedGateway = new GatewayDAO();
    savedGateway.macAddress = gatewayInput.macAddress;
    savedGateway.name = gatewayInput.name;
    savedGateway.description = gatewayInput.description;
    savedGateway.network = fakeNetwork;
    //savedGateway.sensors = [];

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
    }));

    (GatewayRepository as jest.Mock).mockImplementation(() => ({
        createGateway: jest.fn().mockResolvedValue(savedGateway)
    }));

    const result = await gatewayController.createGateway("net123", gatewayInput);

    expect(result).toEqual({
        macAddress: "abc",
        name: "Gateway Test",
        description: "Test Desc",
    });
    });

    it("createGateway: should throw error if network not found", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
    }));

    const gatewayInput = {
        macAddress: "abc",
        name: "Gateway Test",
        description: "Test Desc"
    };

    await expect(
        gatewayController.createGateway("net123", gatewayInput)
    ).rejects.toThrow(NotFoundError);
    });

    it("createGateway: should throw conflict error if gatewayMac already exist", async () => {
     const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const gatewayInput = {
        macAddress: "abc",
        name: "Gateway Test",
        description: "Test Desc"
    };

    const savedGateway = new GatewayDAO();
    savedGateway.macAddress = gatewayInput.macAddress;
    savedGateway.name = gatewayInput.name;
    savedGateway.description = gatewayInput.description;
    savedGateway.network = fakeNetwork;
    //savedGateway.sensors = [];

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
    }));

    (GatewayRepository as jest.Mock).mockImplementation(() => ({
        createGateway: jest.fn().mockRejectedValue(new ConflictError("Gateway with macAddress already exists"))
    }));

    await expect(
        gatewayController.createGateway("net123", gatewayInput)
    ).rejects.toThrow(ConflictError);
    });

    it("updateGateway: should update and return the gateway", async () => {
    const fakeNetwork = new NetworkDAO();
    fakeNetwork.code = "net123";

    const existingGateway = new GatewayDAO();
    existingGateway.macAddress = "abc";
    existingGateway.name = "Old Name";
    existingGateway.description = "Old Desc";
    existingGateway.network = fakeNetwork;
    

    const updatedGateway = new GatewayDAO();
    updatedGateway.macAddress = "def";
    updatedGateway.name = "New Name";
    updatedGateway.description = "New Desc";
    updatedGateway.network = fakeNetwork;
    
    const fakeSensor=new SensorDAO();
    fakeSensor.macAddress="sensorMac";
    fakeSensor.gateway=existingGateway;
    fakeSensor.description="desc";
    fakeSensor.name="name";
    fakeSensor.unit="unit";
    fakeSensor.variable="variable";

    existingGateway.sensors = [fakeSensor];
    updatedGateway.sensors=[fakeSensor];

    const updateInput = {
        macAddress: "def",
        name: "New Name",
        description: "New Desc"
    };

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
    }));

    (GatewayRepository as jest.Mock).mockImplementation(() => ({
        getGatewayByMac: jest.fn().mockResolvedValue(existingGateway),
        updateGateway: jest.fn().mockResolvedValue(updatedGateway)
    }));

    const result = await gatewayController.updateGateway("net123", "abc", updateInput.macAddress,updateInput);

    expect(result).toEqual({
        macAddress: "def",
        name: "New Name",
        description: "New Desc",
        sensors:[
            {
                macAddress: "sensorMac",
                name: "name",
                unit: "unit",
                description: "desc",
                variable:"variable"
            }
        ]
        
    });
    expect(result.sensors[0].macAddress).toBe("sensorMac");
    });

    it("updateGateway: should throw NotFoundError if network not found", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
    }));

    const updateInput = {
        macAddress: "abc",
        name: "New Name",
        description: "New Desc"
    };

    await expect(
       
        gatewayController.updateGateway("net123", "abc",updateInput.macAddress, updateInput)
    ).rejects.toThrow(NotFoundError);
    });

    it("updateGateway: should throw NotFoundError if gateway not found", async () => {
        const fakeNetwork = new NetworkDAO();
        fakeNetwork.code = "net123";

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            updateGateway: jest.fn().mockRejectedValue(new NotFoundError("Gateway not found")),
        }));


        const updateInput = {
            macAddress:"def",
            name: "New Name",
            description: "New Desc"
        };

        await expect(
            gatewayController.updateGateway("net123", "abc", updateInput.macAddress, updateInput)
        ).rejects.toThrow(NotFoundError);
        });

        it("updateGateway: should throw ConflictError if new gatewayMac already exist", async () => {
        const fakeNetwork = new NetworkDAO();
        fakeNetwork.code = "net123";

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            updateGateway: jest.fn().mockRejectedValue(new ConflictError("Gateway with macAddress already exist")),
        }));


        const updateInput = {
            macAddress:"def",
            name: "New Name",
            description: "New Desc"
        };

        await expect(
            gatewayController.updateGateway("net123", "abc", updateInput.macAddress, updateInput)
        ).rejects.toThrow(ConflictError);
        });

        it("deleteGateway: should delete gateway successfully", async () => {
            const fakeNetwork = new NetworkDAO();
            fakeNetwork.code = "net123";

            const fakeGateway = new GatewayDAO();
            fakeGateway.macAddress = "abc";
            fakeGateway.network = fakeNetwork;
            fakeGateway.description="desc";
            fakeGateway.name="name";
            const fakeSensor=new SensorDAO();
            fakeSensor.macAddress="def";
            fakeSensor.gateway=fakeGateway;
            fakeSensor.description="desc";
            fakeSensor.name="name";
            fakeSensor.unit="unit";
            fakeSensor.variable="variable";
            fakeGateway.sensors=[fakeSensor];

            (NetworkRepository as jest.Mock).mockImplementation(() => ({
                getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
            }));

            (GatewayRepository as jest.Mock).mockImplementation(() => ({
                getGatewayByMac: jest.fn().mockResolvedValue(fakeGateway),
                deleteGateway: jest.fn().mockResolvedValue(undefined)
            }));

            await expect(
                gatewayController.deleteGateway("net123", "abc")
            ).resolves.toBeUndefined();
            });

        it("deleteGateway: should throw NotFoundError if network not found", async () => {
            (NetworkRepository as jest.Mock).mockImplementation(() => ({
                getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
            }));

            await expect(
                gatewayController.deleteGateway("net123", "abc")
            ).rejects.toThrow(NotFoundError);
            });
        
        it("deleteGateway: should throw NotFoundError if gateway not found", async () => {
                const fakeNetwork = new NetworkDAO();
                fakeNetwork.code = "net123";

                (NetworkRepository as jest.Mock).mockImplementation(() => ({
                    getNetworkByCode: jest.fn().mockResolvedValue(fakeNetwork)
                }));

                (GatewayRepository as jest.Mock).mockImplementation(() => ({
                    deleteGateway: jest.fn().mockRejectedValue(new NotFoundError("Gateway not found"))
                }));

                await expect(
                    gatewayController.deleteGateway("net123", "abc")
                ).rejects.toThrow(NotFoundError);
                });


    
});
