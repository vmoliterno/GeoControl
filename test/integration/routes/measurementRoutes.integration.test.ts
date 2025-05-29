import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as measurementController from "@controllers/measurementController";
import { UserType } from "@models/UserType";
import {Stats as StatsDTO} from "@dto/Stats";
import {Measurements as MeasurementsDTO} from "@dto/Measurements";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";

jest.mock("@services/authService");
jest.mock("@controllers/measurementController");

describe("MeasurementRoutes integration", () => {
    const token = "Bearer faketoken";
    
    afterEach(() => {
        jest.clearAllMocks();
    });
    
    it("get measurements by network code", async () => {
        const mockMeasurements: MeasurementsDTO[] = [
            {
                sensorMacAddress: "71:B1:CE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T15:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 23.45,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
                measurements: [
                    { createdAt: new Date("2025-02-18T15:30:00Z"), value: 25.86, isOutlier: false },
                    { createdAt: new Date("2025-02-18T16:00:00Z"), value: 25.34, isOutlier: false },
                ],
            },
            {
                sensorMacAddress: "81:C1:DE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T15:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 23.45,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
                measurements: [
                    { createdAt: new Date("2025-02-18T15:30:00Z"), value: 25.86, isOutlier: false },
                    { createdAt: new Date("2025-02-18T16:00:00Z"), value: 25.34, isOutlier: false },
                ],
            },
        ];
        
        // Convert dates to ISO strings
        const mockMeasurementsWithISO = mockMeasurements.map((measurement) => ({
            ...measurement,
            stats: {
                ...measurement.stats,
                startDate: measurement.stats.startDate.toISOString(),
                endDate: measurement.stats.endDate.toISOString(),
            },
            measurements: measurement.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        }));
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getMeasurementsByNetworkCode as jest.Mock).mockResolvedValue(mockMeasurements);
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/measurements")
        .set("Authorization", token);
        
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockMeasurementsWithISO);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
        expect(measurementController.getMeasurementsByNetworkCode).toHaveBeenCalledWith(
            "NET1",
            undefined,
            undefined,
            undefined
        );
    });
    
    
    it("get measurements by network code: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/measurements")
        .set("Authorization", "Bearer invalid");
        
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    
    it("store measurements for a sensor", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.storeMeasurement as jest.Mock).mockResolvedValue(undefined);
        
        const requestBody = [
            { createdAt: "2025-02-18T17:00:00+01:00", value: 1.8567 },
        ];
        
        const response = await request(app)
        .post("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .send(requestBody);
        
        expect(response.status).toBe(201);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator]);
        expect(measurementController.storeMeasurement).toHaveBeenCalledWith(
            "NET1",
            "00:1A:2B:3C:4D:5E",
            "71:B1:CE:01:C6:A9",
            requestBody[0].value,
            requestBody[0].createdAt
        );
    });
    
    it("store measurements for a sensor: 403 InsufficientRightsError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new InsufficientRightsError("Forbidden: Insufficient rights");
        });
        
        const requestBody = [
            { createdAt: "2025-02-18T17:00:00+01:00", value: 1.8567 },
        ];
        
        const response = await request(app)
        .post("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .send(requestBody);
        
        expect(response.status).toBe(403);
        expect(response.body.message).toMatch(/Insufficient rights/);
    });
    
    it("get measurements by sensor mac", async () => {
        const mockMeasurements: MeasurementsDTO = {
            sensorMacAddress: "71:B1:CE:01:C6:A9",
            stats: {
                startDate: new Date("2025-02-18T15:00:00Z"),
                endDate: new Date("2025-02-18T17:00:00Z"),
                mean: 23.45,
                variance: 7.56,
                upperThreshold: 28.95,
                lowerThreshold: 17.95,
            },
            measurements: [
                { createdAt: new Date("2025-02-18T15:30:00Z"), value: 25.86, isOutlier: false },
                { createdAt: new Date("2025-02-18T16:00:00Z"), value: 25.34, isOutlier: false },
            ],
        };
        
        // Convert dates to ISO strings
        const mockMeasurementsWithISO = {
            ...mockMeasurements,
            stats: {
                ...mockMeasurements.stats,
                startDate: mockMeasurements.stats.startDate.toISOString(),
                endDate: mockMeasurements.stats.endDate.toISOString(),
            },
            measurements: mockMeasurements.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        };
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getMeasurementsBySensorMac as jest.Mock).mockResolvedValue(mockMeasurements);
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token);
        
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockMeasurementsWithISO);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
        expect(measurementController.getMeasurementsBySensorMac).toHaveBeenCalledWith(
            "NET1",
            "00:1A:2B:3C:4D:5E",
            "71:B1:CE:01:C6:A9",
            undefined,
            undefined
        );
    });
    
    it("get measurements by sensor mac: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", "Bearer invalid");
        
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    
    it("get stats by sensor mac", async () => {
        const mockStats: StatsDTO = {
            startDate: new Date("2025-02-18T15:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 23.45,
            variance: 7.56,
            upperThreshold: 28.95,
            lowerThreshold: 17.95,
        };
        
        // Convert dates to ISO strings
        const mockStatsWithISO = {
            ...mockStats,
            startDate: mockStats.startDate.toISOString(),
            endDate: mockStats.endDate.toISOString(),
        };
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getStatsBySensorMac as jest.Mock).mockResolvedValue(mockStats);
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", token);
        
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockStatsWithISO);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
        expect(measurementController.getStatsBySensorMac).toHaveBeenCalledWith(
            "NET1",
            "00:1A:2B:3C:4D:5E",
            "71:B1:CE:01:C6:A9",
            undefined,
            undefined
        );
    });
    
    it("get stats by sensor mac: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", "Bearer invalid");
        
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    
    it("get outliers by sensor mac", async () => {
        const mockOutliers: MeasurementsDTO = {
            sensorMacAddress: "71:B1:CE:01:C6:A9",
            stats: {
                startDate: new Date("2025-02-18T15:00:00Z"),
                endDate: new Date("2025-02-18T17:00:00Z"),
                mean: 23.45,
                variance: 7.56,
                upperThreshold: 28.95,
                lowerThreshold: 17.95,
            },
            measurements: [
                { createdAt: new Date("2025-02-18T15:30:00Z"), value: 30.86, isOutlier: true },
                { createdAt: new Date("2025-02-18T16:00:00Z"), value: 12.34, isOutlier: true },
            ],
        };
        
        // Convert dates to ISO strings
        const mockOutliersWithISO = {
            ...mockOutliers,
            stats: {
                ...mockOutliers.stats,
                startDate: mockOutliers.stats.startDate.toISOString(),
                endDate: mockOutliers.stats.endDate.toISOString(),
            },
            measurements: mockOutliers.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        };
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getOutliersBySensorMac as jest.Mock).mockResolvedValue(mockOutliers);
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/outliers")
        .query({ startDate: "2025-02-18T15:00:00Z", endDate: "2025-02-18T17:00:00Z" })
        .set("Authorization", token);
        
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockOutliersWithISO);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
        expect(measurementController.getOutliersBySensorMac).toHaveBeenCalledWith(
            "NET1",
            "00:1A:2B:3C:4D:5E",
            "71:B1:CE:01:C6:A9",
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z"
        );
    });
    
    it("get outliers by sensor mac: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/gateways/00:1A:2B:3C:4D:5E/sensors/71:B1:CE:01:C6:A9/outliers")
        .query({ startDate: "2025-02-18T15:00:00Z", endDate: "2025-02-18T17:00:00Z" })
        .set("Authorization", "Bearer invalid");
        
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    
    it("get stats by network code", async () => {
        const mockStats = [
            {
                sensorMac: "71:B1:CE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T15:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 23.45,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
            },
            {
                sensorMac: "81:C1:DE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T15:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 25.67,
                    variance: 5.34,
                    upperThreshold: 30.35,
                    lowerThreshold: 20.99,
                },
            },
        ];
        
        // Convert dates to ISO strings
        const mockStatsWithISO = mockStats.map((stat) => ({
            ...stat,
            stats: {
                ...stat.stats,
                startDate: stat.stats.startDate.toISOString(),
                endDate: stat.stats.endDate.toISOString(),
            },
        }));
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getStatsByNetworkCode as jest.Mock).mockResolvedValue(mockStats);
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/stats")
        .query({
            startDate: "2025-02-18T15:00:00Z",
            endDate: "2025-02-18T17:00:00Z",
            sensorMacs: ["71:B1:CE:01:C6:A9", "81:C1:DE:01:C6:A9"],
        })
        .set("Authorization", token);
        
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockStatsWithISO);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
        expect(measurementController.getStatsByNetworkCode).toHaveBeenCalledWith(
            "NET1",
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z",
            ["71:B1:CE:01:C6:A9", "81:C1:DE:01:C6:A9"]
        );
    });
    
    it("get stats by network code: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/stats")
        .query({
            startDate: "2025-02-18T15:00:00Z",
            endDate: "2025-02-18T17:00:00Z",
            sensorMacs: ["71:B1:CE:01:C6:A9", "81:C1:DE:01:C6:A9"],
        })
        .set("Authorization", "Bearer invalid");
        
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    
    it("get outliers by network code", async () => {
        const mockOutliers = [
            {
                sensorMac: "71:B1:CE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T15:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 23.45,
                    variance: 7.56,
                    upperThreshold: 28.95,
                    lowerThreshold: 17.95,
                },
                measurements: [
                    { createdAt: new Date("2025-02-18T15:30:00Z"), value: 30.86, isOutlier: true },
                    { createdAt: new Date("2025-02-18T16:00:00Z"), value: 12.34, isOutlier: true },
                ],
            },
            {
                sensorMac: "81:C1:DE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T15:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 25.67,
                    variance: 5.34,
                    upperThreshold: 30.35,
                    lowerThreshold: 20.99,
                },
                measurements: [
                    { createdAt: new Date("2025-02-18T15:30:00Z"), value: 35.86, isOutlier: true },
                    { createdAt: new Date("2025-02-18T16:00:00Z"), value: 10.34, isOutlier: true },
                ],
            },
        ];
        
        // Convert dates to ISO strings
        const mockOutliersWithISO = mockOutliers.map((outlier) => ({
            ...outlier,
            stats: {
                ...outlier.stats,
                startDate: outlier.stats.startDate.toISOString(),
                endDate: outlier.stats.endDate.toISOString(),
            },
            measurements: outlier.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        }));
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (measurementController.getOutliersByNetworkCode as jest.Mock).mockResolvedValue(mockOutliers);
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/outliers")
        .query({
            startDate: "2025-02-18T15:00:00Z",
            endDate: "2025-02-18T17:00:00Z",
            sensorMacs: ["71:B1:CE:01:C6:A9", "81:C1:DE:01:C6:A9"],
        })
        .set("Authorization", token);
        
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockOutliersWithISO);
        expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator, UserType.Viewer]);
        expect(measurementController.getOutliersByNetworkCode).toHaveBeenCalledWith(
            "NET1",
            "2025-02-18T15:00:00Z",
            "2025-02-18T17:00:00Z",
            ["71:B1:CE:01:C6:A9", "81:C1:DE:01:C6:A9"]
        );
    });
    
    it("get outliers by network code: 401 UnauthorizedError", async () => {
        (authService.processToken as jest.Mock).mockImplementation(() => {
            throw new UnauthorizedError("Unauthorized: No token provided");
        });
        
        const response = await request(app)
        .get("/api/v1/networks/NET1/outliers")
        .query({
            startDate: "2025-02-18T15:00:00Z",
            endDate: "2025-02-18T17:00:00Z",
            sensorMacs: ["71:B1:CE:01:C6:A9", "81:C1:DE:01:C6:A9"],
        })
        .set("Authorization", "Bearer invalid");
        
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
    });
    
});