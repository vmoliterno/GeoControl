import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { TestDataSource } from "@test/setup/test-datasource";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import {Measurements as MeasurementsDTO} from "@dto/Measurements";
import {Measurement as MeasurementDTO} from "@dto/Measurement"
import {Stats as StatsDTO} from "@dto/Stats";

describe("GET /networks/:networkCode/measurements (e2e)", () => {
    //let tokenAdmin: string;
    //let tokenOperator: string;
    let tokenViewer: string;
    
    beforeAll(async () => {
        await beforeAllE2e();
        //tokenAdmin = generateToken(TEST_USERS.admin);
        //tokenOperator = generateToken(TEST_USERS.operator);
        tokenViewer = generateToken(TEST_USERS.viewer);
    });
    
    beforeEach(async () => {
        await clearDBnoUser();
    });
    
    afterAll(async () => {
        await afterAllE2e();
    });
    
    it("get all measurements by network code", async () => {
        //inizialize the db
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/measurements")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        const expectedDTOs: MeasurementsDTO[] = [
            {
                sensorMacAddress: "71:B1:CE:01:C6:A9",
                stats: {
                    startDate: new Date("2025-02-18T16:00:00Z"),
                    endDate: new Date("2025-02-18T16:00:00Z"),
                    mean: 20,
                    variance: 0,
                    upperThreshold: 20,
                    lowerThreshold: 20,
                },
                measurements: [
                    {
                        createdAt: new Date("2025-02-18T16:00:00Z"),
                        value: 20,
                        isOutlier: false,
                    },
                ],
            },
            {
                sensorMacAddress: "80:C1:D5:11:C9:B2",
                stats: {
                    startDate: new Date("2025-02-18T17:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 30,
                    variance: 0,
                    upperThreshold: 30,
                    lowerThreshold: 30,
                },
                measurements: [
                    {
                        createdAt: new Date("2025-02-18T17:00:00Z"),
                        value: 30,
                        isOutlier: false,
                    },
                ],
            },
        ];
        
        
        const expectedDTOsWithISO = expectedDTOs.map((measurement) => ({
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
        
        expect(res.status).toBe(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBe(2);
        
        expect(res.body).toEqual(expectedDTOsWithISO);
    });
    
    it("get all measurements by network code: variant 2 networks", async () => {
        //inizialize the db
        await populateFakeDB(2);
        
        const res = await request(app)
        .get("/api/v1/networks/NET2/measurements")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        const expectedDTOs: MeasurementsDTO[] = [
            {
                sensorMacAddress: "80:C1:D5:11:C9:B2",
                stats: {
                    startDate: new Date("2025-02-18T17:00:00Z"),
                    endDate: new Date("2025-02-18T17:00:00Z"),
                    mean: 30,
                    variance: 0,
                    upperThreshold: 30,
                    lowerThreshold: 30,
                },
                measurements: [
                    {
                        createdAt: new Date("2025-02-18T17:00:00Z"),
                        value: 30,
                        isOutlier: false,
                    },
                ],
            },
        ];
        
        
        const expectedDTOsWithISO = expectedDTOs.map((measurement) => ({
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
        
        expect(res.status).toBe(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBe(1);
        
        expect(res.body).toEqual(expectedDTOsWithISO);
    });
    
    it("get all measurements by network code: 401 Unauthorized", async () => {
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/measurements")
        .set("Authorization", "Bearer invalid");
        
        expect(res.status).toBe(401);
        expect(res.body.message).toMatch(/Unauthorized/);
    });
    
    it("get all measurements by network code: 404 network not found", async () => {
        //inizialize the db
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET5/measurements")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        expect(res.status).toBe(404);
        console.log("Messaggio: ", res.body.message)
        expect(res.body.message).toMatch("Network with code 'NET5' not found");
    });
    
});

describe("GET /networks/:networkCode/stats (e2e)", () => {
    //let tokenAdmin: string;
    //let tokenOperator: string;
    let tokenViewer: string;
    
    beforeAll(async () => {
        await beforeAllE2e();
        //tokenAdmin = generateToken(TEST_USERS.admin);
        //tokenOperator = generateToken(TEST_USERS.operator);
        tokenViewer = generateToken(TEST_USERS.viewer);
    });
    
    beforeEach(async () => {
        await clearDBnoUser();
    });
    
    afterAll(async () => {
        await afterAllE2e();
    });
    
    it("get all stats by network code", async () => {
        //inizialize the db
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/stats")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        const statsDto1: StatsDTO = {
            startDate: new Date("2025-02-18T16:00:00Z"),
            endDate: new Date("2025-02-18T16:00:00Z"),
            mean: 20,
            variance: 0,
            upperThreshold: 20,
            lowerThreshold: 20,
        };
        
        const statsDto2: StatsDTO = {
            startDate: new Date("2025-02-18T17:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 30,
            variance: 0,
            upperThreshold: 30,
            lowerThreshold: 30,
        };
        
        const expected = [
            {
                sensorMacAddress: "71:B1:CE:01:C6:A9",
                stats: statsDto1,
            },
            {
                sensorMacAddress: "80:C1:D5:11:C9:B2",
                stats: statsDto2,
            },
        ];
        
        
        const expectedDTOsWithISO = expected.map((sensorStats) => ({
            ...sensorStats,
            stats: {
                ...sensorStats.stats,
                startDate: sensorStats.stats.startDate.toISOString(),
                endDate: sensorStats.stats.endDate.toISOString(),
            },
        }));
        
        expect(res.status).toBe(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBe(2);
        
        expect(res.body).toEqual(expectedDTOsWithISO);
    });
    
    
    it("get all stats by network code: variant 2 networks", async () => {
        //inizialize the db
        await populateFakeDB(2);
        
        const res = await request(app)
        .get("/api/v1/networks/NET2/stats")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        const statsDto2: StatsDTO = {
            startDate: new Date("2025-02-18T17:00:00Z"),
            endDate: new Date("2025-02-18T17:00:00Z"),
            mean: 30,
            variance: 0,
            upperThreshold: 30,
            lowerThreshold: 30,
        };
        
        const expected = [
            {
                sensorMacAddress: "80:C1:D5:11:C9:B2",
                stats: statsDto2,
            },
        ];
        
        const expectedDTOsWithISO = expected.map((sensorStats) => ({
            ...sensorStats,
            stats: {
                ...sensorStats.stats,
                startDate: sensorStats.stats.startDate.toISOString(),
                endDate: sensorStats.stats.endDate.toISOString(),
            },
        }));
        
        expect(res.status).toBe(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBe(1);
        
        expect(res.body).toEqual(expectedDTOsWithISO);
    });
    
    it("get all stats by network code: 401 Unauthorized", async () => {
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/stats")
        .set("Authorization", "Bearer invalid");
        
        expect(res.status).toBe(401);
        expect(res.body.message).toMatch(/Unauthorized/);
    });
    
    
    it("get all stats by network code: 404 network not found", async () => {
        //inizialize the db
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET5/stats")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        expect(res.status).toBe(404);
        expect(res.body.message).toMatch("Network with code 'NET5' not found");
    });
    
});


describe("GET /networks/:networkCode/outliers (e2e)", () => {
let tokenViewer: string;

beforeAll(async () => {
await beforeAllE2e();
tokenViewer = generateToken(TEST_USERS.viewer);
});

beforeEach(async () => {
await clearDBnoUser();
});

afterAll(async () => {
await afterAllE2e();
});

it("get all outliers by network code", async () => {
// Inizializza il database con la configurazione 3
await populateFakeDB(6);

const res = await request(app)
.get("/api/v1/networks/NET1/outliers")
.set("Authorization", `Bearer ${tokenViewer}`);

const expectedDTOs: MeasurementsDTO[] = [
{
sensorMacAddress: "71:B1:CE:01:C6:A9",
stats: {
startDate: new Date("2025-02-18T16:00:00Z"),
endDate: new Date("2025-02-18T16:10:00Z"),
mean: 17.65,
variance: 1389.44,
upperThreshold: 92.2,
lowerThreshold: -56.9,
},
measurements: [
{
createdAt: new Date("2025-02-18T16:10:00Z"),
value: 100,
isOutlier: true,
},
],
},
{
sensorMacAddress: "80:C1:D5:11:C9:B2",
},
];

/*const expectedDTOsWithISO = expectedDTOs.map((measurement) => ({
...measurement,
stats: {
...measurement.stats,
startDate: measurement.stats.startDate.toISOString() ?? undefined,
endDate: measurement.stats.endDate.toISOString() ?? undefined,
},
measurements: measurement.measurements.map((m) => ({
...m,
createdAt: m.createdAt.toISOString(),
})),
}));*/

const expectedDTOsWithISO = expectedDTOs.map((measurement) => ({
  ...measurement,
  stats: measurement.stats
    ? {
        ...measurement.stats,
        startDate: measurement.stats.startDate?.toISOString(),
        endDate: measurement.stats.endDate?.toISOString(),
      }
    : undefined,
  measurements: measurement.measurements
    ? measurement.measurements.map((m) => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
      }))
    : [],
}));

expect(res.status).toBe(200);
expect(res.body).toBeInstanceOf(Array);
expect(res.body.length).toBe(2);
console.log("Risultato: ", res.body);
expect(res.body[0].measurements[0].isOutlier).toEqual(expectedDTOsWithISO[0].measurements[0].isOutlier);
});

it("get all outliers by network code: 401 Unauthorized", async () => {
const res = await request(app)
.get("/api/v1/networks/NET1/outliers")
.set("Authorization", "Bearer invalid");

expect(res.status).toBe(401);
expect(res.body.message).toMatch(/Unauthorized/);
});

it("get all outliers by network code: 404 network not found", async () => {
// Inizializza il database con la configurazione 3
await populateFakeDB(3);

const res = await request(app)
.get("/api/v1/networks/NET5/outliers")
.set("Authorization", `Bearer ${tokenViewer}`);

expect(res.status).toBe(404);
expect(res.body.message).toMatch("Network with code 'NET5' not found");
});
});


describe("GET /sensors/:sensorMac/measurements (e2e)", () => {
    let tokenViewer: string;
    
    beforeAll(async () => {
        await beforeAllE2e();
        tokenViewer = generateToken(TEST_USERS.viewer);
    });
    
    beforeEach(async () => {
        await clearDBnoUser();
    });
    
    afterAll(async () => {
        await afterAllE2e();
    });
    
    it("get all measurements for a sensor", async () => {
        // Inizializza il database con la configurazione 1
        await populateFakeDB(4);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        const expectedDTO: MeasurementsDTO = {
            sensorMacAddress: "71:B1:CE:01:C6:A9",
            stats: {
                startDate: new Date('2025-02-18T16:00:00.000Z'),
                endDate: new Date('2025-02-18T16:30:00.000Z'),
                mean: 36.25,
                variance: 1367.1875,
                upperThreshold: 110.2009972887452,
                lowerThreshold: -37.7009972887452
            },
            measurements: [
                {
                    createdAt: new Date('2025-02-18T16:00:00.000Z'),
                    value: 10,
                    isOutlier: false
                },
                {
                    createdAt: new Date('2025-02-18T16:10:00.000Z'),
                    value: 20,
                    isOutlier: false
                },
                {
                    createdAt: new Date('2025-02-18T16:20:00.000Z'),
                    value: 100,
                    isOutlier: false
                },
                {
                    createdAt: new Date('2025-02-18T16:30:00.000Z'),
                    value: 15,
                    isOutlier: false
                }
            ],
        };
        
        
        const expectedDTOWithISO = {
            ...expectedDTO,
            stats: {
                ...expectedDTO.stats,
                startDate: expectedDTO.stats.startDate.toISOString(),
                endDate: expectedDTO.stats.endDate.toISOString(),
            },
            measurements: expectedDTO.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        };
        
        expect(res.status).toBe(200);
        expect(res.body).toEqual(expectedDTOWithISO);
    });
    
    it("get all measurements for a sensor: 401 Unauthorized", async () => {
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", "Bearer invalid");
        
        expect(res.status).toBe(401);
        expect(res.body.message).toMatch(/Unauthorized/);
    });
    
    it("get all measurements for a sensor: 404 sensor not found", async () => {
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/00:00:00:00:00:00/measurements")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        expect(res.status).toBe(404);
        expect(res.body.message).toMatch("Sensor with macAddress '00:00:00:00:00:00' not found");
    });
});

describe("GET /sensors/:sensorMac/stats (e2e)", () => {
    
    let tokenViewer: string;
    
    beforeAll(async () => {
        await beforeAllE2e();
        tokenViewer = generateToken(TEST_USERS.viewer);
    });
    
    beforeEach(async () => {
        await clearDBnoUser();
    });
    
    afterAll(async () => {
        await afterAllE2e();
    });
    
    it("get all stats of a sensor", async () => {
        //inizialize the db
        await populateFakeDB(4);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        const expectedDTO: StatsDTO = {
            startDate: new Date('2025-02-18T16:00:00.000Z'),
            endDate: new Date('2025-02-18T16:30:00.000Z'),
            mean: 36.25,
            variance: 1367.1875,
            upperThreshold: 110.2009972887452,
            lowerThreshold: -37.7009972887452
        };
        
        const expectedDTOWithISO = {
            ...expectedDTO,
            startDate: expectedDTO.startDate.toISOString(),
            endDate: expectedDTO.endDate.toISOString(),
        }
        
        expect(res.status).toBe(200);
        expect(res.body).toEqual(expectedDTOWithISO);
    });
    
    //VERIFICARE IL RITORNO
    it("get all stats of a sensor: variant no measurements", async () => {
        //inizialize the db
        await populateFakeDB(5);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        expect(res.status).toBe(200);
        
        //expect(res.body).toEqual({});
        expect(res.body).toEqual({"lowerThreshold": 0, "mean": 0, "upperThreshold": 0, "variance": 0});
    });
    
    it("get all stats of a sensor: 401 Unauthorized", async () => {
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", "Bearer invalid");
        
        expect(res.status).toBe(401);
        expect(res.body.message).toMatch(/Unauthorized/);
    });
    
    
    it("get all stats of a sensor: 404 sensor not found", async () => {
        //inizialize the db
        await populateFakeDB(1);
        
        const res = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/00:00:00:00:00:00/stats")
        .set("Authorization", `Bearer ${tokenViewer}`);
        
        expect(res.status).toBe(404);
        expect(res.body.message).toMatch("Sensor with macAddress '00:00:00:00:00:00' not found");
    });
    
});

describe("POST /sensors/:sensorMac/measurements (e2e)", () => {
    
    let tokenViewer: string;
    let tokenOperator: string;
    
    beforeAll(async () => {
        await beforeAllE2e();
        tokenViewer = generateToken(TEST_USERS.viewer);
        tokenOperator = generateToken(TEST_USERS.operator);
    });
    
    beforeEach(async () => {
        await clearDBnoUser();
    });
    
    afterAll(async () => {
        await afterAllE2e();
    });
    
    it("Store measurements for a sensor", async () => {
        //inizialize the db
        await populateFakeDB(5);
        
        const measurementsToStore: MeasurementDTO[] = [
            {
                createdAt: new Date("2025-02-18T16:00:00Z"),
                value: 25,
            },
            {
                createdAt: new Date("2025-02-18T18:00:00Z"),
                value: 1.8567,
            },
        ];
        
        const res = await request(app)
        .post("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", `Bearer ${tokenOperator}`)
        .send(measurementsToStore);
        
        expect(res.status).toBe(201);
        
        const resFind = await request(app)
        .get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", `Bearer ${tokenOperator}`);

        expect(resFind.status).toBe(200);
        
        const expectedDTO: MeasurementsDTO = {
            sensorMacAddress: '71:B1:CE:01:C6:A9',
            stats: {
                startDate: new Date("2025-02-18T16:00:00.000Z"),
                endDate: new Date("2025-02-18T18:00:00.000Z"),
                mean: 13.42835,
                variance: 133.90308372249999,
                upperThreshold: 36.57165,
                lowerThreshold: -9.71495
            },
            measurements: [
                {
                    createdAt: new Date("2025-02-18T16:00:00.000Z"),
                    value: 25,
                    isOutlier: false
                },
                {
                    createdAt: new Date("2025-02-18T18:00:00.000Z"),
                    value: 1.8567,
                    isOutlier: false
                }
            ]
        };
        
        
        const expectedDTOWithISO = {
            ...expectedDTO,
            stats: {
                ...expectedDTO.stats,
                startDate: expectedDTO.stats.startDate.toISOString(),
                endDate: expectedDTO.stats.endDate.toISOString(),
            },
            measurements: expectedDTO.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        };

        expect(resFind.body).toEqual(expectedDTOWithISO);
    });
    
    it("Store measurements for a sensor: 401 Unauthorized", async () => {
        
        await populateFakeDB(5);
        
        const measurementsToStore: MeasurementDTO[] = [
            {
                createdAt: new Date("2025-02-18T16:00:00Z"),
                value: 25,
            },
            {
                createdAt: new Date("2025-02-18T18:00:00Z"),
                value: 1.8567,
            },
        ];
        
        const res = await request(app)
        .post("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", "Bearer invalid")
        .send(measurementsToStore);
        
        expect(res.status).toBe(401);
        expect(res.body.message).toMatch(/Unauthorized/);
    });

    it("Store measurements for a sensor: 403 Insuffucuent rights", async () => {
        
        await populateFakeDB(5);
        
        const measurementsToStore: MeasurementDTO[] = [
            {
                createdAt: new Date("2025-02-18T16:00:00Z"),
                value: 25,
            },
            {
                createdAt: new Date("2025-02-18T18:00:00Z"),
                value: 1.8567,
            },
        ];
        
        const res = await request(app)
        .post("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", `Bearer ${tokenViewer}`)
        .send(measurementsToStore);
        
        expect(res.status).toBe(403);
        expect(res.body.message).toMatch("Forbidden: Insufficient rights");
    });
    
    
    it("get all stats of a sensor: 404 sensor not found", async () => {
        await populateFakeDB(5);
        
        const measurementsToStore: MeasurementDTO[] = [
            {
                createdAt: new Date("2025-02-18T16:00:00Z"),
                value: 25,
            },
            {
                createdAt: new Date("2025-02-18T18:00:00Z"),
                value: 1.8567,
            },
        ];
        
        const res = await request(app)
        .post("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/00:00:00:00:00:00/measurements")
        .set("Authorization", `Bearer ${tokenOperator}`)
        .send(measurementsToStore);
        
        expect(res.status).toBe(404);
        expect(res.body.message).toMatch("Sensor with macAddress '00:00:00:00:00:00' not found");
    });
    
});

//MANCA IL TEST PER /api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers
describe("GET /sensors/:sensorCode/outliers (e2e)", () => {
let tokenViewer: string;

beforeAll(async () => {
await beforeAllE2e();
tokenViewer = generateToken(TEST_USERS.viewer);
});

beforeEach(async () => {
await clearDBnoUser();
});

afterAll(async () => {
await afterAllE2e();
});

it("get all outliers by sensor code", async () => {
// Inizializza il database con la configurazione 3
await populateFakeDB(6);

const res = await request(app)
.get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers")
.set("Authorization", `Bearer ${tokenViewer}`);

const expectedDTO: MeasurementsDTO = 
{
sensorMacAddress: "71:B1:CE:01:C6:A9",
stats: {
startDate: new Date("2025-02-18T16:00:00Z"),
endDate: new Date("2025-02-18T16:10:00Z"),
mean: 17.65,
variance: 1389.45,
upperThreshold: 92.2,
lowerThreshold: -56.9,
},
measurements: [
{
createdAt: new Date("2025-02-18T16:10:00Z"),
value: 100,
isOutlier: true,
},
],
};

const expectedDTOWithISO = {
            ...expectedDTO,
            stats: {
                ...expectedDTO.stats,
                startDate: expectedDTO.stats.startDate.toISOString(),
                endDate: expectedDTO.stats.endDate.toISOString(),
            },
            measurements: expectedDTO.measurements.map((m) => ({
                ...m,
                createdAt: m.createdAt.toISOString(),
            })),
        };

expect(res.status).toBe(200);
console.log("Risultato: ", res.body);
expect(res.body.measurements).toHaveLength(1);
expect(res.body.measurements[0].value).toEqual(expectedDTOWithISO.measurements[0].value);
});

it("get all outliers by sensor code: 401 Unauthorized", async () => {
const res = await request(app)
.get("/api/v1/networks/NET1/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers")
.set("Authorization", "Bearer invalid");

expect(res.status).toBe(401);
expect(res.body.message).toMatch(/Unauthorized/);
});

it("get all outliers by sensor code: 404 network not found", async () => {
// Inizializza il database con la configurazione 3
await populateFakeDB(3);

const res = await request(app)
.get("/api/v1/networks/NET5/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers")
.set("Authorization", `Bearer ${tokenViewer}`);

expect(res.status).toBe(404);
expect(res.body.message).toMatch("Network with code 'NET5' not found");
});
});


async function populateFakeDB(conf: number){
    const netRepo = new NetworkRepository();
    const gateRepo = new GatewayRepository();
    const senRepo = new SensorRepository();
    const mesRepo = new MeasurementRepository();
    
    let network1: any;
    let network2: any;
    let gateway1: any;
    let gateway2: any;
    let sensor1: any;
    let sensor2: any;
    
    switch (conf) {
        case 1:
        // Conf1: 1 network, 1 gateway, 2 sensor same net, 2 measurement (one per sens)
        network1 = await netRepo.createNetwork("NET1");
        gateway1 = await gateRepo.createGateway(network1.code,"94:3F:BE:4C:4A:79");
        sensor1 = await senRepo.createSensor(gateway1.macAddress,"71:B1:CE:01:C6:A9");
        sensor2 = await senRepo.createSensor(gateway1.macAddress,"80:C1:D5:11:C9:B2");
        await mesRepo.storeMeasurement(sensor1.macAddress,20,"2025-02-18T16:00:00Z");
        await mesRepo.storeMeasurement(sensor2.macAddress,30,"2025-02-18T17:00:00Z");
        break;
        case 2:
        // Conf2: 2 network, 2 gateway, 2 sensor diff net, 2 measurement (one per sens)
        network1 = await netRepo.createNetwork("NET1");
        network2 = await netRepo.createNetwork("NET2");
        gateway1 = await gateRepo.createGateway(network1.code,"94:3F:BE:4C:4A:79");
        gateway2 = await gateRepo.createGateway(network2.code,"22:3B:AE:CC:1B:52");
        sensor1 = await senRepo.createSensor(gateway1.macAddress,"71:B1:CE:01:C6:A9");
        sensor2 = await senRepo.createSensor(gateway2.macAddress,"80:C1:D5:11:C9:B2");
        await mesRepo.storeMeasurement(sensor1.macAddress,20,"2025-02-18T16:00:00Z");
        await mesRepo.storeMeasurement(sensor2.macAddress,30,"2025-02-18T17:00:00Z");
        break;
        case 3:
        // Configurazione 3: 1 network, 1 gateway, 2 sensori con misurazioni (1 outlier per sensore)
        network1 = await netRepo.createNetwork("NET1");
        gateway1 = await gateRepo.createGateway(network1.code, "94:3F:BE:4C:4A:79");
        sensor1 = await senRepo.createSensor(gateway1.macAddress, "71:B1:CE:01:C6:A9");
        sensor2 = await senRepo.createSensor(gateway1.macAddress, "80:C1:D5:11:C9:B2");
        
        await mesRepo.storeMeasurement(sensor1.macAddress, 20, "2025-02-18T16:00:00Z"); // Non outlier
        await mesRepo.storeMeasurement(sensor1.macAddress, 25, "2025-02-18T17:10:00Z");
        await mesRepo.storeMeasurement(sensor1.macAddress, 300, "2025-02-18T18:10:00Z"); // Outlier
        await mesRepo.storeMeasurement(sensor1.macAddress, 22.5, "2025-02-18T17:30:00Z");
        
        await mesRepo.storeMeasurement(sensor2.macAddress, 50, "2025-02-18T16:00:00Z"); // Non outlier
        await mesRepo.storeMeasurement(sensor2.macAddress, 60, "2025-02-18T17:00:00Z");
        await mesRepo.storeMeasurement(sensor2.macAddress, -200, "2025-02-18T18:10:00Z"); // Outlier
        await mesRepo.storeMeasurement(sensor2.macAddress, 55.5, "2025-02-18T17:30:00Z");
        break;
        case 4:
        // Configurazione 4: 1 network, 1 gateway, 1 sensore con più misurazioni
        network1 = await netRepo.createNetwork("NET1");
        gateway1 = await gateRepo.createGateway(network1.code, "94:3F:BE:4C:4A:79");
        sensor1 = await senRepo.createSensor(gateway1.macAddress, "71:B1:CE:01:C6:A9");
        
        await mesRepo.storeMeasurement(sensor1.macAddress, 10, "2025-02-18T16:00:00Z");
        await mesRepo.storeMeasurement(sensor1.macAddress, 20, "2025-02-18T16:10:00Z");
        await mesRepo.storeMeasurement(sensor1.macAddress, 100, "2025-02-18T16:20:00Z");
        await mesRepo.storeMeasurement(sensor1.macAddress, 15, "2025-02-18T16:30:00Z");
        break;
        case 5:
        // No misurazioni
        network1 = await netRepo.createNetwork("NET1");
        gateway1 = await gateRepo.createGateway(network1.code, "94:3F:BE:4C:4A:79");
        sensor1 = await senRepo.createSensor(gateway1.macAddress, "71:B1:CE:01:C6:A9");
        break;
        case 6:
            // Configurazione 3: 1 network, 1 gateway, 2 sensori con misurazioni (1 outlier per sensore)
            network1 = await netRepo.createNetwork("NET1");
            gateway1 = await gateRepo.createGateway(network1.code, "94:3F:BE:4C:4A:79");
            sensor1 = await senRepo.createSensor(gateway1.macAddress, "71:B1:CE:01:C6:A9");
            sensor2 = await senRepo.createSensor(gateway1.macAddress, "80:C1:D5:11:C9:B2");
            
            await mesRepo.storeMeasurement(sensor1.macAddress, 1, "2025-02-18T16:00:00Z"); // Non outlier
            await mesRepo.storeMeasurement(sensor1.macAddress, 1, "2025-02-18T17:10:00Z");
            await mesRepo.storeMeasurement(sensor1.macAddress, 1, "2025-02-18T18:10:00Z"); 
            await mesRepo.storeMeasurement(sensor1.macAddress, 1, "2025-02-18T17:30:00Z");
            await mesRepo.storeMeasurement(sensor1.macAddress, 0.9, "2025-02-18T16:00:00Z"); 
            await mesRepo.storeMeasurement(sensor1.macAddress, 100, "2025-02-18T17:10:00Z"); //outlier

            await mesRepo.storeMeasurement(sensor2.macAddress, 50, "2025-02-18T16:00:00Z"); // Non outlier
            await mesRepo.storeMeasurement(sensor2.macAddress, 60, "2025-02-18T17:00:00Z");
            await mesRepo.storeMeasurement(sensor2.macAddress, -200, "2025-02-18T18:10:00Z"); // Outlier
            await mesRepo.storeMeasurement(sensor2.macAddress, 55.5, "2025-02-18T17:30:00Z");
            break;
        default:
        throw new Error(`Unsupported configuration: ${conf}`);
    }
}

async function clearDBnoUser() {
    await TestDataSource.getRepository(MeasurementDAO).clear();
    await TestDataSource.getRepository(SensorDAO).clear();
    await TestDataSource.getRepository(GatewayDAO).clear();
    await TestDataSource.getRepository(NetworkDAO).clear();
}