import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { Measurement as MeasurementDTO} from "@dto/Measurement";
import { Measurements as MeasurementsDTO} from "@dto/Measurements";
import { Stats as StatsDTO } from "@dto/Stats";
import { createMeasurmentDTO, createMeasurmentsDTO, mapMeasurmentDAOToDTO, mapMeasurementsToDTO } from "@services/mapperService";

/*
const mockMap = jest.fn();

jest.mock("@services/mapperService", () => ({
...jest.requireActual("@services/mapperService"),
mapMeasurmentDAOToDTO: jest.fn((measurementDAO) => {
return {
createdAt: measurementDAO.createdAt,
value: measurementDAO.value,
isOutlier: measurementDAO.isOutlier,
};
}),
mapMeasurementsToDTO: jest.fn((sensorMac,measurementDAO,stats) => {
return {

};
}),
}));
*/

describe("MeasurementService", () => {
    it("Create a MeasurementDTO with all fields", () => {
        const createdAt = new Date("2025-02-18T16:00:00Z");
        const value = 25.5;
        const isOutlier = false;
        
        const measurementDTO: MeasurementDTO = createMeasurmentDTO(createdAt, value, isOutlier);
        
        expect(measurementDTO).toEqual({
            createdAt,
            value,
            isOutlier
        });
    });
    
    it("Create a MeasurementDTO with only required fields", () => {
        const createdAt = new Date("2025-02-18T16:00:00Z");
        const value = 25.5;
        
        const measurementDTO: MeasurementDTO = createMeasurmentDTO(createdAt, value);
        
        expect(measurementDTO).toEqual({
            createdAt,
            value,
            isOutlier: undefined
        });
    });
    
    it("Create a MeasurementsDTO with all fields", () => {
        const sensorMacAddress = "71:B1:CE:01:C6:A9";
        const stats: StatsDTO = {
            startDate: new Date("2025-02-18T16:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 23.45,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95
        };
        const measurements: MeasurementDTO[] = [
            { createdAt: new Date("2025-02-18T16:00:00Z"), value: 25.5, isOutlier: false },
            { createdAt: new Date("2025-02-18T17:00:00Z"), value: 26.0, isOutlier: true }
        ];
        
        const measurementsDTO: MeasurementsDTO = createMeasurmentsDTO(sensorMacAddress, stats, measurements);
        
        expect(measurementsDTO).toEqual({
            sensorMacAddress,
            stats,
            measurements
        });
    });
    
    it("Create a MeasurementsDTO with only required fields", () => {
        const sensorMacAddress = "71:B1:CE:01:C6:A9";
        
        const measurementsDTO: MeasurementsDTO = createMeasurmentsDTO(sensorMacAddress);
        
        expect(measurementsDTO).toEqual({
            sensorMacAddress,
            stats: undefined,
            measurements: undefined
        });
    });
    
    it("Map MeasurmentDAOToDTO", () => {
        const networkDAO = new NetworkDAO();
        const gatewayDAO = new GatewayDAO();
        const sensorDAO = new SensorDAO();
        networkDAO.id = 1;
        networkDAO.code = "NET1";
        gatewayDAO.id = 1;
        gatewayDAO.macAddress = "00:11:22:33:44:55";
        gatewayDAO.network = networkDAO;
        sensorDAO.id = 1;
        sensorDAO.macAddress = "71:B1:CE:01:C6:A9";
        sensorDAO.gateway = gatewayDAO;
        
        const measurementDAO: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 25.5,
            isOutlier: false,
            sensor: sensorDAO,
        };
        
        const measurementDTO: MeasurementDTO = mapMeasurmentDAOToDTO(measurementDAO);
        
        expect(measurementDTO).toEqual({
            createdAt: measurementDAO.createdAt,
            value: measurementDAO.value,
            isOutlier: measurementDAO.isOutlier
        });
    });
    
    it("Map MeasurementsDAOToDTO", async () => {
        const networkDAO = new NetworkDAO();
        const gatewayDAO = new GatewayDAO();
        const sensorDAO = new SensorDAO();
        networkDAO.id = 1;
        networkDAO.code = "NET1";
        gatewayDAO.id = 1;
        gatewayDAO.macAddress = "00:11:22:33:44:55";
        gatewayDAO.network = networkDAO;
        sensorDAO.id = 1;
        sensorDAO.macAddress = "71:B1:CE:01:C6:A9";
        sensorDAO.gateway = gatewayDAO;
        
        const measurementDAO1: MeasurementDAO = {
            id: 1,
            createdAt: new Date("2025-02-18T16:00:00Z"),
            value: 25.5,
            isOutlier: false,
            sensor: sensorDAO,
        };
        
        const measurementDAO2: MeasurementDAO = {
            id: 2,
            createdAt: new Date("2025-02-18T17:00:00Z"),
            value: 30.0,
            isOutlier: true,
            sensor: sensorDAO,
        };
        
        const stats: StatsDTO = {
            startDate: new Date("2025-02-18T16:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 27.75,
            variance: 6.25,
            upperThreshold: 40.25,
            lowerThreshold: 15.25,
        };
        
        const measurementsDTO: MeasurementsDTO = await mapMeasurementsToDTO(
            sensorDAO.macAddress,
            [measurementDAO1, measurementDAO2],
            stats
        );
        
        expect(measurementsDTO).toEqual({
            sensorMacAddress: sensorDAO.macAddress,
            stats: stats,
            measurements: [
                {
                    createdAt: measurementDAO1.createdAt,
                    value: measurementDAO1.value,
                    isOutlier: measurementDAO1.isOutlier,
                },
                {
                    createdAt: measurementDAO2.createdAt,
                    value: measurementDAO2.value,
                    isOutlier: measurementDAO2.isOutlier,
                },
            ],
        });
    });
    
    it("Map MeasurementsDAOToDTO: measurements undefined", async () => {
        const sensorMac = "71:B1:CE:01:C6:A9";
        const stats: StatsDTO = {
            startDate: new Date("2025-02-18T16:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 27.75,
            variance: 6.25,
            upperThreshold: 40.25,
            lowerThreshold: 15.25,
        };
        
        const result = await mapMeasurementsToDTO(sensorMac, undefined, stats);
        
        expect(result).toEqual({
            sensorMacAddress: sensorMac,
            stats: stats,
            measurements: undefined,
        });
    });
    
    it("Map MeasurementsDAOToDTO: measurements empty", async () => {
        const sensorMac = "71:B1:CE:01:C6:A9";
        const stats: StatsDTO = {
            startDate: new Date("2025-02-18T16:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 27.75,
            variance: 6.25,
            upperThreshold: 40.25,
            lowerThreshold: 15.25,
        };
        const result = await mapMeasurementsToDTO(sensorMac, [], stats);
        
        expect(result).toEqual({
            sensorMacAddress: sensorMac,
            stats: undefined,
            measurements: undefined,
        });
    });
});