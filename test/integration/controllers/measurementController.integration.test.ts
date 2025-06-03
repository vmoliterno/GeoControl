import * as measurementController from "@controllers/measurementController";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { computeMeasurementsStats } from "@services/statsService";
import { mapMeasurementsToDTO } from "@services/mapperService";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@repositories/NetworkRepository");
jest.mock("@repositories/GatewayRepository");
jest.mock("@repositories/SensorRepository");
jest.mock("@repositories/MeasurementRepository");
jest.mock("@services/statsService");

describe("measurementController integration", () => {
    
    beforeEach(() => {
        jest.clearAllMocks(); // Reimposta lo stato dei mock
    });
    
    it("get measurements of a network: mapperService integration", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensors
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        const fakeSensor2DAO: SensorDAO = {
            id: 2,
            macAddress: "81:B2:CA:11:D6:A8",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const fakeMeasurement2DAO: MeasurementDAO = {
            id: 2,
            createdAt: new Date("2025-02-18T17:00:00Z"),
            value: 23.5,
            isOutlier: false,
            sensor: fakeSensor2DAO,
        };
        
        const expected1DTO = {
            createdAt: fakeMeasurement1DAO.createdAt,
            value: fakeMeasurement1DAO.value,
            isOutlier: fakeMeasurement1DAO.isOutlier,
        };
        
        const expected2DTO = {
            createdAt: fakeMeasurement2DAO.createdAt,
            value: fakeMeasurement2DAO.value,
            isOutlier: fakeMeasurement2DAO.isOutlier,
        };
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getMeasurementsByNetworkCode: jest.fn().mockResolvedValue([
                {
                    sensorMacs: fakeSensor1DAO.macAddress,
                    measurements: [fakeMeasurement1DAO],
                },
                {
                    sensorMacs: fakeSensor2DAO.macAddress,
                    measurements: [fakeMeasurement2DAO],
                },
            ]),
        }));
        
        // Mock computeMeasurementsStats
        (computeMeasurementsStats as jest.Mock).mockImplementation((measurements) => ({
            startDate:undefined,
            endDate:undefined,
            mean: 27.0,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
        }));
        
        const result = await measurementController.getMeasurementsByNetworkCode("NET1");
        
        expect(result).toEqual([
            {
                sensorMacAddress: fakeSensor1DAO.macAddress,
                measurements: [expected1DTO],
                stats: {
                    startDate:undefined,
                    endDate:undefined,
                    mean: 27.0,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
            {
                sensorMacAddress: fakeSensor2DAO.macAddress,
                measurements: [expected2DTO],
                stats: {
                    startDate:undefined,
                    endDate:undefined,
                    mean: 27.0,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
        ]);
    });
    
    /* USELESS VERIFIED IN THE NETWORK REPO
    it("get measurements of a network: network not found", async () => {
    
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
    getNetworkByCode: jest.fn().mockResolvedValue([]),
    }));
    
    await expect(measurementController.getMeasurementsByNetworkCode("NET3")).rejects.toThrow(
    NotFoundError
    );
    
    });
    */
    
    it("get stats of a network: mapperService integration", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensors
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        const fakeSensor2DAO: SensorDAO = {
            id: 2,
            macAddress: "81:B2:CA:11:D6:A8",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const fakeMeasurement2DAO: MeasurementDAO = {
            id: 2,
            createdAt: new Date("2025-02-18T17:00:00Z"),
            value: 23.5,
            isOutlier: false,
            sensor: fakeSensor2DAO,
        };
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getMeasurementsByNetworkCode: jest.fn().mockResolvedValue([
                {
                    sensorMacs: fakeSensor1DAO.macAddress,
                    measurements: [fakeMeasurement1DAO],
                },
                {
                    sensorMacs: fakeSensor2DAO.macAddress,
                    measurements: [fakeMeasurement2DAO],
                },
            ]),
        }));
        
        // Mock computeMeasurementsStats
        (computeMeasurementsStats as jest.Mock).mockImplementation((measurements) => ({
            startDate:undefined,
            endDate:undefined,
            mean: 27.0,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
        }));
        
        const result = await measurementController.getStatsByNetworkCode("NET1");
        
        expect(result).toEqual([
            {
                sensorMacAddress: fakeSensor1DAO.macAddress,
                stats: {
                    startDate:undefined,
                    endDate:undefined,
                    mean: 27.0,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
            {
                sensorMacAddress: fakeSensor2DAO.macAddress,
                stats: {
                    startDate:undefined,
                    endDate:undefined,
                    mean: 27.0,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
        ]);
    });
    
    it("get outliers of a network: mapperService integration", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensors
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        const fakeSensor2DAO: SensorDAO = {
            id: 2,
            macAddress: "81:B2:CA:11:D6:A8",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const fakeMeasurement2DAO: MeasurementDAO = {
            id: 2,
            createdAt: new Date("2025-02-18T17:00:00Z"),
            value: 23.5,
            isOutlier: false,
            sensor: fakeSensor2DAO,
        };
        
        const fakeMeasurement3DAO: MeasurementDAO = {
            id: 3,
            createdAt: new Date("2025-02-18T18:00:00Z"),
            value: 40.5,
            isOutlier: true,
            sensor: fakeSensor2DAO,
        };
        
        const expectedDTO = {
            createdAt: fakeMeasurement3DAO.createdAt,
            value: fakeMeasurement3DAO.value,
            isOutlier: fakeMeasurement3DAO.isOutlier,
        };
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getMeasurementsByNetworkCode: jest.fn().mockResolvedValue([
                {
                    sensorMacs: fakeSensor1DAO.macAddress,
                    measurements: [fakeMeasurement1DAO],
                },
                {
                    sensorMacs: fakeSensor2DAO.macAddress,
                    measurements: [fakeMeasurement2DAO, fakeMeasurement3DAO],
                },
            ]),
        }));
        
        // Mock computeMeasurementsStats
        (computeMeasurementsStats as jest.Mock).mockImplementationOnce((measurements) => ({
            startDate:"2025-02-18T18:00:00",
            endDate:"2025-02-18T18:00:00",
            mean: 30.5,
            variance: 0,
            upperThreshold: 30.5,
            lowerThreshold: 30.5,
        })).mockImplementationOnce((measurements) => ({
            startDate:"2025-02-18T17:00:00",
            endDate:"2025-02-18T17:00:00",
            mean: 27.0,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
    }));
        
        const result = await measurementController.getOutliersByNetworkCode("NET1");
        
        expect(result).toEqual([
            {
                sensorMacAddress: fakeSensor1DAO.macAddress,
                measurements: undefined,
                stats: {
                    startDate:"2025-02-18T18:00:00",
                    endDate:"2025-02-18T18:00:00",
                    mean: 30.5,
                    variance: 0,
                    upperThreshold: 30.5,
                    lowerThreshold: 30.5,
                },
            },
            {
                sensorMacAddress: fakeSensor2DAO.macAddress,
                measurements: [expectedDTO],
                stats: {
                    startDate:"2025-02-18T17:00:00",
                    endDate:"2025-02-18T17:00:00",
                    mean: 27.0,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
        ]);
    });
    
    it("storeMeasurement", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensors
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: undefined,
            sensor: fakeSensor1DAO,
        };
        
        const mockStoreMeasurement = jest.fn();
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(fakeGatewayDAO),
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue(fakeSensor1DAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            storeMeasurement: mockStoreMeasurement,
        }));
        
        await measurementController.storeMeasurement(
            fakeNetworkDAO.code,
            fakeGatewayDAO.macAddress,
            fakeSensor1DAO.macAddress,
            fakeMeasurement1DAO.value,
            "2025-02-18T16:00:00Z"
        );
        
        expect(mockStoreMeasurement).toHaveBeenCalledWith(
            fakeSensor1DAO.macAddress,
            fakeMeasurement1DAO.value,
            "2025-02-18T16:00:00Z"
        );
        
    });
    
    it("get measurements by sensor mac", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensor
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const fakeMeasurement2DAO: MeasurementDAO = {
            id: 2,
            createdAt: new Date("2025-02-18T19:00:00Z"),
            value: 23.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const expected1DTO = {
            createdAt: fakeMeasurement1DAO.createdAt,
            value: fakeMeasurement1DAO.value,
            isOutlier: fakeMeasurement1DAO.isOutlier,
        };
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(fakeGatewayDAO),
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue(fakeSensor1DAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getMeasurementsBySensorMac: jest.fn().mockResolvedValue([fakeMeasurement1DAO]),
        }));
        
        (computeMeasurementsStats as jest.Mock).mockImplementation(() => ({
            startDate: "2025-02-18T16:00:00Z",
            endDate: "2025-02-18T16:00:00Z",
            mean: 30.5,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
        }));
        
        const result = await measurementController.getMeasurementsBySensorMac(
            fakeNetworkDAO.code,
            fakeGatewayDAO.macAddress,
            fakeSensor1DAO.macAddress,
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z"
        );
        
        expect(result).toEqual(
            {
                sensorMacAddress: fakeSensor1DAO.macAddress,
                measurements: [expected1DTO],
                stats: {
                    startDate: "2025-02-18T16:00:00Z",
                    endDate: "2025-02-18T16:00:00Z",
                    mean: 30.5,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
        );
    });
    
    it("get stats by sensor mac", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensor
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const expected1DTO = {
            createdAt: fakeMeasurement1DAO.createdAt,
            value: fakeMeasurement1DAO.value,
            isOutlier: fakeMeasurement1DAO.isOutlier,
        };
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(fakeGatewayDAO),
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue(fakeSensor1DAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getMeasurementsBySensorMac: jest.fn().mockResolvedValue([fakeMeasurement1DAO]),
        }));
        
        (computeMeasurementsStats as jest.Mock).mockImplementation(() => ({
            startDate: "2025-02-18T16:00:00Z",
            endDate: "2025-02-18T16:00:00Z",
            mean: 30.5,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
        }));
        
        const result = await measurementController.getStatsBySensorMac(
            fakeNetworkDAO.code,
            fakeGatewayDAO.macAddress,
            fakeSensor1DAO.macAddress,
        );
        
        expect(result).toEqual(
            {
                startDate: "2025-02-18T16:00:00Z",
                endDate: "2025-02-18T16:00:00Z",
                mean: 30.5,
                variance: 7.56,
                upperThreshold: 28.95,
                lowerThreshold: 17.95,
            },
        );
    });
    
    it("get outliers by sensor mac: mapperService integration", async () => {
        // Mock Network
        const fakeNetworkDAO: NetworkDAO = {
            id: 1,
            code: "NET1",
            name: undefined,
            description: undefined,
            gateways: undefined,
        };
        
        // Mock Gateway
        const fakeGatewayDAO: GatewayDAO = {
            id: 1,
            macAddress: "00:1A:2B:3C:4D:5E",
            name: undefined,
            description: undefined,
            network: fakeNetworkDAO,
            sensors: undefined,
        };
        
        // Mock Sensor
        const fakeSensor1DAO: SensorDAO = {
            id: 1,
            macAddress: "71:B1:CE:01:C6:A9",
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined,
            gateway: fakeGatewayDAO,
            measurements: undefined,
        };
        
        // Mock Measurements
        const fakeMeasurement1DAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 30.5,
            isOutlier: true,
            sensor: fakeSensor1DAO,
        };
        const fakeMeasurement2DAO: MeasurementDAO = {
            id: 2,
            createdAt: new Date("2025-02-18T17:00:00Z"),
            value: 20.5,
            isOutlier: false,
            sensor: fakeSensor1DAO,
        };
        
        const expected1DTO = {
            createdAt: fakeMeasurement1DAO.createdAt,
            value: fakeMeasurement1DAO.value,
            isOutlier: fakeMeasurement1DAO.isOutlier,
        };
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO),
        }));
        
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(fakeGatewayDAO),
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue(fakeSensor1DAO),
        }));
        
        (MeasurementRepository as jest.Mock).mockImplementation(() => ({
            getMeasurementsBySensorMac: jest.fn().mockResolvedValue([fakeMeasurement1DAO,fakeMeasurement2DAO]),
        }));
        
        (computeMeasurementsStats as jest.Mock).mockImplementation(() => ({
            startDate: "2025-02-18T16:00:00Z",
            endDate: "2025-02-18T17:00:00Z",
            mean: 25.5,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
        }));
        
        const result = await measurementController.getOutliersBySensorMac(
            fakeNetworkDAO.code,
            fakeGatewayDAO.macAddress,
            fakeSensor1DAO.macAddress,
        );
        
        expect(result).toEqual(
            {
                sensorMacAddress: fakeSensor1DAO.macAddress,
                measurements: [expected1DTO],
                stats: {
                    startDate: "2025-02-18T16:00:00Z",
                    endDate: "2025-02-18T17:00:00Z",
                    mean: 25.5,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
        );
    });
});

describe("checkPath cases", () => {
    it("Valid path", async () => {
        const networkCode = "NET1";
        const gatewayMac = "00:1A:2B:3C:4D:5E";
        const sensorMac = "71:B1:CE:01:C6:A9";
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({ code: networkCode })
        }));
        
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue({ macAddress: gatewayMac })
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue({ macAddress: sensorMac })
        }));
        
        await expect(measurementController.checkPath(networkCode, gatewayMac, sensorMac)).resolves.not.toThrow();
    });

    it("Invalid path: Network not found", async () => {
        const networkCode = "NETT1";
        const gatewayMac = "00:1A:2B:3C:4D:5E";
        const sensorMac = "71:B1:CE:01:C6:A9";
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn(()=>{
                throw new NotFoundError(`Network with code '${networkCode}' not found`);
            })
        }));
        
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue({ macAddress: gatewayMac })
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue({ macAddress: sensorMac })
        }));
        
        await expect(measurementController.checkPath(networkCode, gatewayMac, sensorMac)).rejects.toThrow(NotFoundError);
    });

    it("Invalid path: Gateway not found", async () => {
        const networkCode = "NET1";
        const gatewayMac = "00:1A:2B:3C:4D.5E";
        const sensorMac = "71:B1:CE:01:C6:A9";
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({ code: networkCode })
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn(()=>{
                throw new NotFoundError(`Gateway with mac '${gatewayMac}' not found`);
            })
        }));
        
        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue({ macAddress: sensorMac })
        }));
        
        await expect(measurementController.checkPath(networkCode, gatewayMac, sensorMac)).rejects.toThrow(NotFoundError);
    });

    it("Invalid path: Sensor not found", async () => {
        const networkCode = "NET1";
        const gatewayMac = "00:1A:2B:3C:4D.5E";
        const sensorMac = "71:B1:CE:01:CL:A9";
        
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({ code: networkCode })
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue({ macAddress: gatewayMac })
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn(()=>{
                throw new NotFoundError(`Sensor with mac '${sensorMac}' not found`);
            })
        }));

        await expect(measurementController.checkPath(networkCode, gatewayMac, sensorMac)).rejects.toThrow(NotFoundError);
    });
});