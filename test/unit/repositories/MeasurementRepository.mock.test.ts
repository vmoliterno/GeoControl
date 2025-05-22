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
                { macAddress: "00:1A:2B:3C:4D:5E", network: { code: "NET1" } }, // Gateway
            ])
            .mockResolvedValueOnce([
                { macAddress: "71:B1:CE:01:C6:A9", gateway: { macAddress: "00:1A:2B:3C:4D:5E" } }, // Sensor
            ])
            .mockResolvedValueOnce([
                {
                    createdAt: new Date("2025-02-18T16:00:00Z"),
                    value: 21.8567,
                    isOutlier: false,
                    sensor: { macAddress: "71:B1:CE:01:C6:A9" },
                }, // Measurement
            ]);

        const result = await repo.getMeasurementsByNetworkCode("NET1");

        expect(result).toEqual([
            {
                sensorMacs: "71:B1:CE:01:C6:A9",
                measurements: [
                    {
                        createdAt: new Date("2025-02-18T16:00:00Z"),
                        value: 21.8567,
                        isOutlier: false,
                        sensor: { macAddress: '71:B1:CE:01:C6:A9' }
                    },
                ],
            },
        ]);

        // First call: gatewayRepository
        expect(mockFind).toHaveBeenNthCalledWith(1, {
            relations: { network: true },
            where: { network: { code: "NET1" } },
        });

        // Second call: sensorRepository
        expect(mockFind).toHaveBeenNthCalledWith(2, {
            relations: { gateway: true },
            where: { gateway: { macAddress: "00:1A:2B:3C:4D:5E" } },
        });

        // Third call: measurementsRepository
        expect(mockFind).toHaveBeenNthCalledWith(3, {
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: In(["71:B1:CE:01:C6:A9"]),
                },
            },
        });

    });
/*
    it("get measurements of a network : with correct optional parameters", async () => {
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

        mockFind.mockResolvedValue([mockMeasurement]);

        const result = await repo.getMeasurementsByNetworkCode(
            "NET1",
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z",
            ["71:B1:CE:01:C6:A9"]
        );

        expect(result).toEqual([
            {
                sensorMacs: "71:B1:CE:01:C6:A9",
                measurements: [
                    {
                        createdAt: new Date("2025-02-18T16:00:00Z"),
                        value: 21.8567,
                        isOutlier: false,
                    },
                ],
            },
        ]);

        expect(mockFind).toHaveBeenCalledWith({
            relations: { sensor: true },
            where: {
                sensor: {
                    macAddress: In(["71:B1:CE:01:C6:A9"]),
                },
                createdAt: Between(
                    new Date("2025-02-18T15:00:00Z"),
                    new Date("2025-02-18T17:00:00Z")
                ),
            },
            });

        });
*/
});
