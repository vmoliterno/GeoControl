import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { SensorDAO } from "@models/dao/SensorDAO";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { Between, In } from "typeorm";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockUpdate = jest.fn();

jest.mock("@database", () => ({
    AppDataSource: {
        getRepository: () => ({
            find: mockFind,
            save: mockSave,
            update: mockUpdate
        })
    }
}));

describe("MeasurementRepository: mocked database", () => {
    const repo = new MeasurementRepository();
    
    beforeEach(() => {
        jest.clearAllMocks();
    });
    
    it("get measurements of a network : no optional parameters", async () => {
        // Mock Network
        const mockNetwork = new NetworkDAO;
        mockNetwork.code = "NET1";
        
        // Mock Gateway
        const mockGateway = new GatewayDAO;
        mockGateway.macAddress = "00:1A:2B:3C:4D:5E" 
        mockGateway.network = mockNetwork;
        
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        mockSensor.gateway = mockGateway;
        
        // Mock Measurement
        const mockMeasurement = new MeasurementDAO();
        mockMeasurement.createdAt = new Date("2025-02-18T16:00:00Z");
        mockMeasurement.value = 21.8567;
        mockMeasurement.isOutlier = false;
        mockMeasurement.sensor = mockSensor;
        
        // Follow the calls order
        mockFind
        .mockResolvedValueOnce([
            { macAddress: mockGateway.macAddress, network: { code: mockNetwork.code } }, // Gateway
        ])
        .mockResolvedValueOnce([
            { macAddress: mockSensor.macAddress, gateway: { macAddress: mockGateway.macAddress } }, // Sensor
        ])
        .mockResolvedValueOnce([
            {
                createdAt: mockMeasurement.createdAt,
                value: mockMeasurement.value,
                isOutlier: mockMeasurement.isOutlier,
                sensor: { macAddress: mockSensor.macAddress },
            }, // Measurement
        ]);
        
        const result = await repo.getMeasurementsByNetworkCode("NET1");
        
        expect(result).toEqual([
            {
                sensorMacs: mockSensor.macAddress,
                measurements: [
                    {
                        createdAt: mockMeasurement.createdAt,
                        value: mockMeasurement.value,
                        isOutlier: mockMeasurement.isOutlier,
                        sensor: { macAddress: mockSensor.macAddress }
                    },
                ],
            },
        ]);
        
        // First call: gatewayRepository
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            relations: { network: true },
            where: { network: { code: mockNetwork.code } },
        });
        
        // Second call: sensorRepository
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { gateway: true },
            where: { gateway: { macAddress: mockGateway.macAddress } },
        });
        
        // Third call: measurementsRepository
        expect(mockFind).toHaveBeenNthCalledWith(3, {
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: In([mockSensor.macAddress]),
                },
            },
        });
        
    });
    
    it("get measurements of a network : with optional parameters", async () => {
        // Mock Network
        const mockNetwork = new NetworkDAO;
        mockNetwork.code = "NET1";
        
        // Mock Gateway
        const mockGateway = new GatewayDAO;
        mockGateway.macAddress = "00:1A:2B:3C:4D:5E" 
        mockGateway.network = mockNetwork;
        
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        mockSensor.gateway = mockGateway;
        const mockSensor2=new SensorDAO();
        mockSensor2.macAddress = "71:B1:CE:01:C6:A8";
        mockSensor2.gateway = mockGateway;
        
        // Mock Measurement1
        const mockMeasurement1 = new MeasurementDAO();
        mockMeasurement1.createdAt = new Date("2025-02-18T16:00:00Z");
        mockMeasurement1.value = 21.8567;
        mockMeasurement1.isOutlier = false;
        mockMeasurement1.sensor = mockSensor;
        
        // Follow the calls order
        mockFind
        .mockResolvedValueOnce([
            { macAddress: mockGateway.macAddress, network: { code: mockNetwork.code } }, // Gateway
        ])
        .mockResolvedValueOnce([
            { macAddress: mockSensor.macAddress, gateway: { macAddress: mockGateway.macAddress } },
            { macAddress: mockSensor2.macAddress, gateway: { macAddress: mockGateway.macAddress } }, // Sensor
        ])
        .mockResolvedValueOnce([
            {
                createdAt: mockMeasurement1.createdAt,
                value: mockMeasurement1.value,
                isOutlier: mockMeasurement1.isOutlier,
                sensor: { macAddress: mockSensor.macAddress },
            },
        ]);
        
        const result = await repo.getMeasurementsByNetworkCode(
            "NET1",
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z",
            ["71:B1:CE:01:C6:A9","71:B1:CE:01:C6:A8"]
        );
        
        console.log(`result: ${result}`);
        
        expect(result).toEqual([
            {
                sensorMacs: mockSensor.macAddress,
                measurements: [
                    {
                        createdAt: mockMeasurement1.createdAt,
                        value: mockMeasurement1.value,
                        isOutlier: mockMeasurement1.isOutlier,
                        sensor: { macAddress: mockSensor.macAddress }
                    },
                ],
            },
            {
                sensorMacs:mockSensor2.macAddress,
                measurements:[]
            }
        ]);
        
        // First call: gatewayRepository
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            relations: { network: true },
            where: { network: { code: mockNetwork.code } },
        });
        
        // Second call: sensorRepository
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { gateway: true },
            where: { gateway: { macAddress: mockGateway.macAddress } },
        });
        
        // Third call: measurementsRepository
        expect(mockFind).toHaveBeenNthCalledWith(3, {
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: In([mockSensor.macAddress,mockSensor2.macAddress]),
                },
                createdAt: Between(
                    new Date("2025-02-18T15:00:00Z"), // startDate
                    new Date("2025-02-18T17:00:00Z")  // endDate
                )
            },
        });
        
    });
    
    
    it("store measurements", async () => {
        // Mock Network
        const mockNetwork = new NetworkDAO;
        mockNetwork.code = "NET1";
        
        // Mock Gateway
        const mockGateway = new GatewayDAO;
        mockGateway.macAddress = "00:1A:2B:3C:4D:5E" 
        mockGateway.network = mockNetwork;
        
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        mockSensor.gateway = mockGateway;
        
        // Mock existing measurements of the sensor
        const mockExistingMeasurement1 = new MeasurementDAO();
        mockExistingMeasurement1.createdAt = new Date("2025-02-18T15:00:00Z");
        mockExistingMeasurement1.value = 20.5;
        mockExistingMeasurement1.isOutlier = false;
        mockExistingMeasurement1.sensor = mockSensor;
        
        const mockExistingMeasurement2 = new MeasurementDAO();
        mockExistingMeasurement2.createdAt = new Date("2025-02-18T14:00:00Z");
        mockExistingMeasurement2.value = 22.1;
        mockExistingMeasurement2.isOutlier = false;
        mockExistingMeasurement2.sensor = mockSensor;
        
        const mockExistingMeasurements = [mockExistingMeasurement1, mockExistingMeasurement2];
        
        // Mock the new measurement to be saved
        const mockNewMeasurement = new MeasurementDAO();
        mockNewMeasurement.createdAt = new Date("2025-02-18T16:00:00Z");
        mockNewMeasurement.value = 21.8567;
        mockNewMeasurement.isOutlier = false;
        mockNewMeasurement.sensor = mockSensor;
        
        // Mock find calls in order:
        mockFind
        .mockResolvedValueOnce([mockSensor]) // sensorRepository.find returns array
        .mockResolvedValueOnce(mockExistingMeasurements); // measurementRepository.find for getMeasurementsBySensorMac
        
        // Mock save to return the saved measurement
        mockSave.mockResolvedValue(mockNewMeasurement);
        
        const result = await repo.storeMeasurement(
            mockSensor.macAddress, 
            mockNewMeasurement.value, 
            mockNewMeasurement.createdAt.toISOString()
        );
        
        expect(result).toEqual(mockNewMeasurement);
        
        expect(mockSave).toHaveBeenCalledWith({
            createdAt: mockNewMeasurement.createdAt,
            value: mockNewMeasurement.value,
            isOutlier: mockNewMeasurement.isOutlier,
            sensor: mockSensor
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            where: { macAddress: mockSensor.macAddress }
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: mockSensor.macAddress,
                }
            }
        });
    });

    it("store measurements without date and without value", async () => {
        // Mock Network
        const mockNetwork = new NetworkDAO;
        mockNetwork.code = "NET1";
        
        // Mock Gateway
        const mockGateway = new GatewayDAO;
        mockGateway.macAddress = "00:1A:2B:3C:4D:5E" 
        mockGateway.network = mockNetwork;
        
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        mockSensor.gateway = mockGateway;
        
        // Mock existing measurements of the sensor
        const mockExistingMeasurement1 = new MeasurementDAO();
        mockExistingMeasurement1.createdAt = new Date("2025-02-18T15:00:00Z");
        mockExistingMeasurement1.value = 20.5;
        mockExistingMeasurement1.isOutlier = false;
        mockExistingMeasurement1.sensor = mockSensor;
        
        const mockExistingMeasurement2 = new MeasurementDAO();
        mockExistingMeasurement2.createdAt = new Date("2025-02-18T14:00:00Z");
        mockExistingMeasurement2.value = 22.1;
        mockExistingMeasurement2.isOutlier = false;
        mockExistingMeasurement2.sensor = mockSensor;
        
        const mockExistingMeasurements = [mockExistingMeasurement1, mockExistingMeasurement2];
        
        // Mock the new measurement to be saved
        const mockNewMeasurement = new MeasurementDAO();
        mockNewMeasurement.createdAt = new Date();
        mockNewMeasurement.value = 0;
        mockNewMeasurement.isOutlier = false;
        mockNewMeasurement.sensor = mockSensor;
        
        // Mock find calls in order:
        mockFind
        .mockResolvedValueOnce([mockSensor]) // sensorRepository.find returns array
        .mockResolvedValueOnce(mockExistingMeasurements); // measurementRepository.find for getMeasurementsBySensorMac
        
        // Mock save to return the saved measurement
        mockSave.mockResolvedValue(mockNewMeasurement);
        
        const result = await repo.storeMeasurement(
            mockSensor.macAddress, 
            //mockNewMeasurement.value, 
            //mockNewMeasurement.createdAt.toISOString()
        );
        
        expect(result).toEqual(mockNewMeasurement);
        
        expect(mockSave).toHaveBeenCalledWith(expect.objectContaining({
            //createdAt: mockNewMeasurement.createdAt,
            value: mockNewMeasurement.value,
            isOutlier: mockNewMeasurement.isOutlier,
            sensor: mockSensor
        }));
        
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            where: { macAddress: mockSensor.macAddress }
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: mockSensor.macAddress,
                }
            }
        });
    });

     it("store measurements changing outlier", async () => {
        // Mock Network
        const mockNetwork = new NetworkDAO;
        mockNetwork.code = "NET1";
        
        // Mock Gateway
        const mockGateway = new GatewayDAO;
        mockGateway.macAddress = "00:1A:2B:3C:4D:5E" 
        mockGateway.network = mockNetwork;
        
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        mockSensor.gateway = mockGateway;
        
        // Mock existing measurements of the sensor
        const mockExistingMeasurement1 = new MeasurementDAO();
        mockExistingMeasurement1.createdAt = new Date("2025-02-18T15:00:00Z");
        mockExistingMeasurement1.value = 1;
        mockExistingMeasurement1.isOutlier = false;
        mockExistingMeasurement1.sensor = mockSensor;
        
        const mockExistingMeasurement2 = new MeasurementDAO();
        mockExistingMeasurement2.value = 25;
        mockExistingMeasurement2.createdAt = new Date("2025-02-18T14:00:00Z");
        mockExistingMeasurement2.isOutlier = true;
        mockExistingMeasurement2.sensor = mockSensor;
        const mockExistingMeasurements=[];

        for(let i=0;i<15;i++){
            mockExistingMeasurements.push(mockExistingMeasurement1);
        }    
        mockExistingMeasurements.push(mockExistingMeasurement2);
        //const mockExistingMeasurements = [mockExistingMeasurement1, mockExistingMeasurement2];
        
        // Mock the new measurement to be saved
        const mockNewMeasurement = new MeasurementDAO();
        mockNewMeasurement.createdAt = new Date("2025-02-18T16:00:00Z");
        mockNewMeasurement.value = 100;
        mockNewMeasurement.isOutlier = true;
        mockNewMeasurement.sensor = mockSensor;
        
        // Mock find calls in order:
        mockFind
        .mockResolvedValueOnce([mockSensor]) // sensorRepository.find returns array
        .mockResolvedValueOnce(mockExistingMeasurements); // measurementRepository.find for getMeasurementsBySensorMac
        
        // Mock save to return the saved measurement
        mockSave.mockResolvedValue(mockNewMeasurement);
        
        const result = await repo.storeMeasurement(
            mockSensor.macAddress, 
            mockNewMeasurement.value, 
            mockNewMeasurement.createdAt.toISOString()
        );
        
        expect(result).toEqual(mockNewMeasurement);
        
        expect(mockSave).toHaveBeenCalledWith({
            createdAt: mockNewMeasurement.createdAt,
            value: mockNewMeasurement.value,
            isOutlier: mockNewMeasurement.isOutlier,
            sensor: mockSensor
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            where: { macAddress: mockSensor.macAddress }
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: mockSensor.macAddress,
                }
            }
        });

        console.log("Measurement 1 isOutlier:", mockExistingMeasurement1.isOutlier);
        console.log("Measurement 2 isOutlier:", mockExistingMeasurement2.isOutlier);
        expect(mockUpdate).toHaveBeenCalledWith(mockExistingMeasurement2.id, {
            isOutlier: false
        });
        expect(mockUpdate).toHaveBeenCalled();
    });
    
    /* NOW CHECKED IN THE CONTROLLER
    it("store measurements: sensor not found", async () => {
    mockFind.mockResolvedValueOnce([]);
    
    await expect(repo.storeMeasurement("fakeSensor")).rejects.toThrow(
    NotFoundError
    );
    });
    */
    
    it("get outliers by network code", async () => {
        // Mock gateway
        const mockGateway = { macAddress: "00:1A:2B:3C:4D:5E", network: { code: "NET1" } };
        
        // Mock sensors
        const mockSensor1 = { macAddress: "71:B1:CE:01:C6:A9", gateway: mockGateway };
        const mockSensor2 = { macAddress: "71:B1:CE:01:C6:B0", gateway: mockGateway };
        
        // Mock measurements (only outliers)
        const mockMeasurement1 = {
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 25.5,
            isOutlier: true,
            sensor: { macAddress: "71:B1:CE:01:C6:A9" },
        };
        const mockMeasurement2 = {
            createdAt: new Date("2025-02-18T16:30:00Z"),
            value: 30.0,
            isOutlier: true,
            sensor: { macAddress: "71:B1:CE:01:C6:B0" },
        };
        
        // Mock repository calls
        mockFind
        .mockResolvedValueOnce([mockGateway]) // Gateways
        .mockResolvedValueOnce([mockSensor1, mockSensor2]) // Sensors
        .mockResolvedValueOnce([mockMeasurement1, mockMeasurement2]); // Measurements
        
        const result = await repo.getOutliersByNetworkCode("NET1");
        
        expect(result).toEqual([
            {
                sensorMacs: "71:B1:CE:01:C6:A9",
                measurements: [mockMeasurement1],
            },
            {
                sensorMacs: "71:B1:CE:01:C6:B0",
                measurements: [mockMeasurement2],
            },
        ]);
        
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            relations: { network: true },
            where: { network: { code: "NET1" } },
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { gateway: true },
            where: { gateway: { macAddress: mockGateway.macAddress } },
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(3, {
            relations: { sensor: true },
            where: {
                sensor: { macAddress: In([mockSensor1.macAddress,mockSensor2.macAddress]) },
                isOutlier: true,
            },
        });
    });
    
    it("get outliers by network code: with optional parameters", async () => {
        // Mock gateway
        const mockGateway = { macAddress: "00:1A:2B:3C:4D:5E", network: { code: "NET1" } };
        
        // Mock sensor
        const mockSensor = { macAddress: "71:B1:CE:01:C6:A9", gateway: mockGateway };
        const mockSensor2 = { macAddress: "71:B1:CE:01:C6:A8", gateway: mockGateway };

        
        // Mock measurements
        const mockMeasurement1 = {
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 25.5,
            isOutlier: true,
            sensor: { macAddress: "71:B1:CE:01:C6:A9" },
        };
        
        
        mockFind
        .mockResolvedValueOnce([mockGateway]) // Gateways
        .mockResolvedValueOnce([mockSensor,mockSensor2]) // Sensors
        .mockResolvedValueOnce([mockMeasurement1]); // Measurements
        
        const repo = new MeasurementRepository();
        const result = await repo.getOutliersByNetworkCode(
            "NET1",
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z",
            ["71:B1:CE:01:C6:A9","71:B1:CE:01:C6:A8"]
        );
        console.log(result);
        expect(result).toEqual([
            {
                sensorMacs: mockSensor.macAddress,
                measurements: [mockMeasurement1],
            },
            {
                sensorMacs:mockSensor2.macAddress,
                measurements:[],
            }
        ]);
        
        expect(mockFind).toHaveBeenNthCalledWith(3, {
            relations: { sensor: true },
            where: {
                sensor: { macAddress: In([mockSensor.macAddress,mockSensor2.macAddress]) },
                isOutlier: true,
                createdAt: Between(
                    new Date("2025-02-18T15:00:00Z"),
                    new Date("2025-02-18T17:00:00Z")
                ),
            },
        });
    });
    
    it("get measurements by sensor mac", async () => {
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        
        // Mock Measurements
        const mockMeasurement1 = new MeasurementDAO();
        mockMeasurement1.createdAt = new Date("2025-02-18T16:00:00Z");
        mockMeasurement1.value = 21.8567;
        mockMeasurement1.isOutlier = false;
        mockMeasurement1.sensor = mockSensor;
        
        const mockMeasurement2 = new MeasurementDAO();
        mockMeasurement2.createdAt = new Date("2025-02-18T17:00:00Z");
        mockMeasurement2.value = 22.5;
        mockMeasurement2.isOutlier = true;
        mockMeasurement2.sensor = mockSensor;
        
        // Mock repository call
        mockFind.mockResolvedValueOnce([mockMeasurement1, mockMeasurement2]);
        
        const result = await repo.getMeasurementsBySensorMac(mockSensor.macAddress);
        
        expect(result).toEqual([mockMeasurement1, mockMeasurement2]);
        
        expect(mockFind).toHaveBeenCalledWith({
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: mockSensor.macAddress,
                },
            },
        });
    });
    
    it("get measurements by sensor mac: with optional parameters", async () => {
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        
        // Mock Measurements
        const mockMeasurement1 = new MeasurementDAO();
        mockMeasurement1.createdAt = new Date("2025-02-18T16:00:00Z");
        mockMeasurement1.value = 21.8567;
        mockMeasurement1.isOutlier = false;
        mockMeasurement1.sensor = mockSensor;
        
        const mockMeasurement2 = new MeasurementDAO();
        mockMeasurement2.createdAt = new Date("2025-02-18T17:00:00Z");
        mockMeasurement2.value = 22.5;
        mockMeasurement2.isOutlier = true;
        mockMeasurement2.sensor = mockSensor;
        
        // Mock repository call
        mockFind.mockResolvedValueOnce([mockMeasurement1, mockMeasurement2]);
        
        const result = await repo.getMeasurementsBySensorMac(
            mockSensor.macAddress,
            "2025-02-18T15:00:00Z",
            "2025-02-18T18:00:00Z"
        );
        
        expect(result).toEqual([mockMeasurement1, mockMeasurement2]);
        expect(result[1].value).toEqual(22.5);
        expect(mockFind).toHaveBeenCalledWith({
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: mockSensor.macAddress,
                },
                createdAt: Between(
                    new Date("2025-02-18T15:00:00Z"),
                    new Date("2025-02-18T18:00:00Z")
                ),
            },
        });
    });
    
    it("get measurements by sensor mac: no measurements", async () => {
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        
        mockFind.mockResolvedValueOnce([]);
        
        const result = await repo.getMeasurementsBySensorMac(mockSensor.macAddress);
        
        expect(result).toEqual([]);
        
        expect(mockFind).toHaveBeenCalledWith({
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: "71:B1:CE:01:C6:A9",
                },
            },
        });
    });
    
    it("get outliers by sensor mac", async () => {
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        
        // Mock Measurements
        const mockMeasurement1 = new MeasurementDAO();
        mockMeasurement1.createdAt = new Date("2025-02-18T16:00:00Z");
        mockMeasurement1.value = 21.8567;
        mockMeasurement1.isOutlier = false;
        mockMeasurement1.sensor = mockSensor;
        
        const mockMeasurement2 = new MeasurementDAO();
        mockMeasurement2.createdAt = new Date("2025-02-18T17:00:00Z");
        mockMeasurement2.value = 22.5;
        mockMeasurement2.isOutlier = true;
        mockMeasurement2.sensor = mockSensor;
        
        // Mock repository calls
        mockFind
        .mockResolvedValueOnce([mockSensor]) // Sensors
        .mockResolvedValueOnce([mockMeasurement2]); // Measurements
        
        const result = await repo.getOutliersBySensorMac(mockSensor.macAddress);
        
        expect(result).toEqual([mockMeasurement2]);
        
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            where: { macAddress: mockSensor.macAddress },
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { sensor: true },
            where: {
                sensor: { macAddress: mockSensor.macAddress },
                isOutlier: true,
            },
        });
    });
    
    it("get outliers by sensor mac: with optional parameters", async () => {
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        
        // Mock Measurements (only outliers)
        const mockMeasurement1 = new MeasurementDAO();
        mockMeasurement1.createdAt = new Date("2025-02-18T16:00:00Z");
        mockMeasurement1.value = 25.5;
        mockMeasurement1.isOutlier = true;
        mockMeasurement1.sensor = mockSensor;
        
        const mockMeasurement2 = new MeasurementDAO();
        mockMeasurement2.createdAt = new Date("2025-02-18T18:00:00Z"); // Outside range
        mockMeasurement2.value = 30.0;
        mockMeasurement2.isOutlier = true;
        mockMeasurement2.sensor = mockSensor;
        
        // Mock repository calls
        mockFind
        .mockResolvedValueOnce([mockSensor]) // Sensors
        .mockResolvedValueOnce([mockMeasurement1]); // Measurements (filtered by date)
        
        const result = await repo.getOutliersBySensorMac(
            mockSensor.macAddress,
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z"
        );
        
        expect(result).toEqual([mockMeasurement1]);
        
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            where: { macAddress: mockSensor.macAddress },
        });
        
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { sensor: true },
            where: {
                sensor: { macAddress: mockSensor.macAddress },
                isOutlier: true,
                createdAt: Between(
                    new Date("2025-02-18T15:00:00Z"),
                    new Date("2025-02-18T17:00:00Z")
                ),
            },
        });
    });
    
    it("get outliers by sensor mac: no measurements", async () => {
        // Mock Sensor
        const mockSensor = new SensorDAO();
        mockSensor.macAddress = "71:B1:CE:01:C6:A9";
        
        mockFind
        .mockResolvedValueOnce([mockSensor]) // Sensors;
        .mockResolvedValueOnce([]);
        
        const result = await repo.getOutliersBySensorMac(mockSensor.macAddress);
        
        expect(result).toEqual([]);
    });
    
    /* NOW CHECKED IN THE CONTROLLER
    it("get outliers by sensor mac: sensor not found", async () => {
    mockFind.mockResolvedValueOnce([]);
    
    await expect(repo.getOutliersBySensorMac("fakeSensor")).rejects.toThrow(
    NotFoundError
    );
    });
    */
});
