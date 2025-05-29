import * as sensorController from "@controllers/sensorController";
import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { MeasurementDAO } from "@dao/MeasurementDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { getSensor } from "@controllers/sensorController";
import { isVariableDeclaration } from "typescript";
import { getNetworkByCode } from "@controllers/networkController";
import { endOfSecond } from "date-fns";

jest.mock("@repositories/SensorRepository");
jest.mock("@repositories/GatewayRepository");
jest.mock("@repositories/NetworkRepository");

describe("SensorController integration", () => {
    it("get sensor", async () => {

        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;

        const sensor = new SensorDAO();
        sensor.macAddress = "00:11:22:33:44:66";
        sensor.name = "TH01";
        sensor.description = "External thermometer";
        sensor.variable = "temperature",
        sensor.unit = "C"
        sensor.gateway = sensorGateway;


        const measurement=new MeasurementDAO();
        measurement.createdAt= new Date("2025");
        measurement.value=20;
        measurement.isOutlier=false;

        sensor.measurements=[measurement];

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
        getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
        getSensorByMac: jest.fn().mockResolvedValue(sensor)
        }));

        const result = await sensorController.getSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66");

        expect(result).toEqual({
        macAddress: "00:11:22:33:44:66",
        name: "TH01",
        description: "External thermometer",
        variable: "temperature",
        unit: "C",    
        measurements: [{
                createdAt: "2025",
                value: 20,
                isOutlier: false,
            }]
        });
        expect(result.macAddress).toBe("00:11:22:33:44:66");
    });

    it("get sensor: Network Not Found", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn((code: string)=>{
                console.log("mock getNetByCode ",code);
                throw new NotFoundError(`Network with code '${code}' not found`);
            })
        }));    

        await expect(
            sensorController.getSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
        ).rejects.toThrow(NotFoundError);    
    });

    it("get sensor: Gateway Not Found", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac:  jest.fn((networkCode: string, gatewayMac:string)=>{
                console.log("mock getGatewayByMac ",networkCode, gatewayMac);
                throw new NotFoundError(`Gateway with mac '${gatewayMac}' not found`);
            })
        }));

        await expect(
            sensorController.getSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
        ).rejects.toThrow(NotFoundError);
    });

    it("get sensor: Sensor Not Found", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac:  jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac:  jest.fn((networkCode: string, gatewayMac:string, sensorMac: string)=>{
                console.log("mock getSensorByMac ",networkCode, gatewayMac, sensorMac);
                throw new NotFoundError(`Sensor with mac '${sensorMac}' not found`);
            })
        }));

        await expect(
            sensorController.getSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
        ).rejects.toThrow(NotFoundError);
    });

    it("get all sensors", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";
        
        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;

        const sensor1 = new SensorDAO();
        sensor1.macAddress = "00:11:22:33:44:66";
        sensor1.name = "TH01";
        sensor1.description = "External thermometer";
        sensor1.variable = "temperature",
        sensor1.unit = "C"
        sensor1.gateway = sensorGateway;

        const sensor2 = new SensorDAO();
        sensor2.macAddress = "00:11:22:33:44:55";
        sensor2.name = "TH02";
        sensor2.description = "External thermometer";
        sensor2.variable = "temperature",
        sensor2.unit = "C"
        sensor2.gateway = sensorGateway;

        const measurement=new MeasurementDAO();
        //measurement.createdAt="2025-";
        measurement.value=20;
        measurement.isOutlier=false;

        sensor1.measurements=[measurement];

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getAllSensorsByGateway: jest.fn().mockResolvedValue([sensor1, sensor2])
        }));
        
        const result = await sensorController.getAllSensors("net1", "00:11:22:33:00:00");
        expect(result).toEqual([{
                    macAddress: "00:11:22:33:44:66",
                    name: "TH01",
                    description: "External thermometer",
                    variable: "temperature",
                    unit: "C",
                    measurements: [
                        {
                        //createdAt: "def",
                        isOutlier: false,
                        value: 20,
                        }
                    ]
                },
                {
                    macAddress: "00:11:22:33:44:55",
                    name: "TH02",
                    description: "External thermometer",
                    variable: "temperature",
                    unit: "C"
                }
        ])
        expect(result[1].macAddress).toBe("00:11:22:33:44:55");
    });

    it("get all sensors: Network not found", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn((code:string) => {
                console.log("mock getNetByCode", code);
                throw new NotFoundError(`Network with code '${code}' not found`);
            })
        }));

        await expect(
            sensorController.getAllSensors("net1", "00:11:22:33:00:00")
        ).rejects.toThrow(NotFoundError);
    });

    it("get all sensors: Gateway not found", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac:  jest.fn((networkCode: string, gatewayMac:string)=>{
                console.log("mock getGatewayByMac ", networkCode, gatewayMac);
                throw new NotFoundError(`Gateway with mac '${gatewayMac}' not found`);
            })
        }));

        await expect(
            sensorController.getSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
        ).rejects.toThrow(NotFoundError);
    });

    it("create sensor", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;

        const sensorInput = {
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C"
        };

        const savedSensor = new SensorDAO();
        savedSensor.macAddress = sensorInput.macAddress;
        savedSensor.name = sensorInput.name;
        savedSensor.description = sensorInput.description;
        savedSensor.variable = sensorInput.variable;
        savedSensor.unit = sensorInput.unit;
        savedSensor.gateway = sensorGateway;
        //savedSensor.measurments = [];

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            createSensor: jest.fn().mockResolvedValue(savedSensor)
        }));

        const result = await sensorController.createSensor("net1", "00:11:22:33:00:00", sensorInput);

        expect(result).toEqual({
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C"
        });
    });

    it("creat sensor: Network not found", async () => {

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
        }));

        const sensorInput = {
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C"
        };

        await expect(
            sensorController.createSensor("net123", "00:11:22:33:00:00",sensorInput)
        ).rejects.toThrow(NotFoundError);
    });

    it("create sensor: Gateway not found", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn((networkCode: string, gatewayMac:string)=>{
                console.log("mock getByCode ",networkCode);
                throw new NotFoundError(`Gateway with mac '${gatewayMac}' not found`);
            })
        }));

        const sensorInput = {
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C"
        };

        await expect(
            sensorController.createSensor("net123", "00:11:22:33:00:00",sensorInput)
        ).rejects.toThrow(NotFoundError);
    });

    it("create sensor: sensor mac already in use", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";
        
        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;

        const sensorInput = {
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C"
        };

        const savedSensor = new SensorDAO();
        savedSensor.macAddress = sensorInput.macAddress;
        savedSensor.name = sensorInput.name;
        savedSensor.description = sensorInput.description;
        savedSensor.variable = sensorInput.variable;
        savedSensor.unit = sensorInput.unit;
        savedSensor.gateway = sensorGateway;

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            createSensor: jest.fn().mockRejectedValue(new ConflictError("Sensor with macAddress already exists"))
        }));

        await expect(
            sensorController.createSensor("net1", "00:11:22:33:00:00", sensorInput)
        ).rejects.toThrow(ConflictError);
    });

    it("update sensor", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;
        
        const existingSensor = new SensorDAO();
        existingSensor.macAddress = "00:11:22:33:44:66";
        existingSensor.name = "old name";
        existingSensor.description = "old description";
        existingSensor.variable = "old variable";
        existingSensor.unit = "old unit";
        existingSensor.gateway = sensorGateway;

        const updatedSensor = new SensorDAO();
        updatedSensor.macAddress = "00:11:22:33:44:55";
        updatedSensor.name = "new name";
        updatedSensor.description = "new description";
        updatedSensor.variable = "new variable";
        updatedSensor.unit = "new unit";
        updatedSensor.gateway = sensorGateway;
    
        /*
        const measurment=new MeasurementDAO();
        measurement.macAddress="sensorMac";
        measurement.gateway=existingGateway;
        measurement.description="desc";
        measurement.name="name";
        measurement.unit="unit";
        measurement.variable="variable";

        existingSensor.measurements = [measurement];
        updatedSensor.measurements=[measurement];
        */

        const updateInput = {
            macAddress: "00:11:22:33:44:55",
            name: "new name",
            description: "new description",
            variable: "new variable",
            unit: "new unit"
        };

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue(existingSensor),
            updateSensor: jest.fn().mockResolvedValue(updatedSensor)
        }));

        const result = await sensorController.updateSensor("net1", "00:11:22:33:00:00", existingSensor.macAddress, updateInput);

        expect(result).toEqual({
            macAddress: "00:11:22:33:44:55",
            name: "new name",
            description: "new description",
            variable: "new variable",
            unit: "new unit",
            measurements:[
                {
                    value: 20,
                    isOutlier: false
                }
            ]
        
        });
        //expect(result.measurements[0].value).toBe(20);
    });


    it("update sensor: Network not found", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
        }));

        const updateInput = {
            macAddress: "00:11:22:33:44:55",
            name: "new name",
            description: "new description",
            variable: "new variable",
            unit: "new unit"
        };

        await expect(sensorController.updateSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66" , updateInput)
            ).rejects.toThrow(NotFoundError);
    });

    it("update sensor: Gateway not found", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockRejectedValue(new NotFoundError("Gateway not found")),
        }));

        const updateInput = {
            macAddress: "00:11:22:33:44:55",
            name: "new name",
            description: "new description",
            variable: "new variable",
            unit: "new unit"
        };

        await expect(
            sensorController.updateSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66", updateInput)
            ).rejects.toThrow(NotFoundError);
    });
    
    it("update sensor: Sensor not found", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
        sensorGateway.macAddress = "00:11:22:33:00:00";
        sensorGateway.network = sensorNetwork;

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockRejectedValue(new NotFoundError("Sensor not found"))
        }));

        const updateInput = {
            macAddress: "00:11:22:33:44:55",
            name: "new name",
            description: "new description",
            variable: "new variable",
            unit: "new unit"
        };

        await expect(
            sensorController.updateSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66", updateInput)
            ).rejects.toThrow(NotFoundError);
    });


    it("update sensor: sensor mac already exist", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
            sensorGateway.macAddress = "00:11:22:33:00:00";
            sensorGateway.network = sensorNetwork;

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        })); 

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        })); 

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            updateSensor: jest.fn().mockRejectedValue(new ConflictError("Sensor with this mac already exist")),
        }));

        const updateInput = {
            macAddress: "00:11:22:33:44:55",
            name: "new name",
            description: "new description",
            variable: "new variable",
            unit: "new unit"
        };

        await expect(
            sensorController.updateSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66", updateInput)
        ).rejects.toThrow(ConflictError);
    });


    it("delete sensor", async () => {
        const sensorNetwork = new NetworkDAO();
        sensorNetwork.code = "net1";

        const sensorGateway = new GatewayDAO();
            sensorGateway.macAddress = "00:11:22:33:00:00";
            sensorGateway.network = sensorNetwork;

        const sensor=new SensorDAO();
        sensor.macAddress="00:11:22:33:44:66";
        sensor.name="TH01";
        sensor.description="External thermometer";
        sensor.variable="temperature";
        sensor.unit="C";
        sensor.gateway=sensorGateway;

        //const measurement = new MeasurementDAO();
        //sensor.measurements=[fakeSensor];

        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
        }));

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
        }));

        (SensorRepository as jest.Mock).mockImplementation(() => ({
            getSensorByMac: jest.fn().mockResolvedValue(sensor),
            deleteSensor: jest.fn().mockResolvedValue(undefined)
        }));

        await expect(
            sensorController.deleteSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
        ).resolves.toBeUndefined();
    });

    it("delete sensor: Network not found", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Network not found"))
        }));

        await expect(
            sensorController.deleteSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
        ).rejects.toThrow(NotFoundError);
    });
    
    it("delete sensor: Gateway not found", async () => {
            const sensorNetwork = new NetworkDAO();
            sensorNetwork.code = "net1";

            (NetworkRepository as jest.Mock).mockImplementation(() => ({
                getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
            }));

            (GatewayRepository as jest.Mock).mockImplementation(() => ({
                getGatewayByMac: jest.fn().mockRejectedValue(new NotFoundError("Gateway not found"))
            }));

            await expect(
                sensorController.deleteSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
            ).rejects.toThrow(NotFoundError);
    });

    it("delete sensor: Sensor not found", async () => {
            const sensorNetwork = new NetworkDAO();
            sensorNetwork.code = "net1";

            const sensorGateway = new GatewayDAO();
            sensorGateway.macAddress = "00:11:22:33:00:00";
            sensorGateway.network = sensorNetwork;

            (NetworkRepository as jest.Mock).mockImplementation(() => ({
                getNetworkByCode: jest.fn().mockResolvedValue(sensorNetwork)
            }));

            (GatewayRepository as jest.Mock).mockImplementation(() => ({
                getGatewayByMac: jest.fn().mockResolvedValue(sensorGateway)
            }));

            (SensorRepository as jest.Mock).mockImplementation(() => ({
                deleteSensor: jest.fn().mockRejectedValue(new NotFoundError("Sensor not found"))
            }));

            await expect(
                sensorController.deleteSensor("net1", "00:11:22:33:00:00", "00:11:22:33:44:66")
            ).rejects.toThrow(NotFoundError);
    });
   
});



