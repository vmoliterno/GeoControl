import { SensorDAO } from "@models/dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { createSensorDTO, mapSensorDAOToDTO } from "@services/mapperService";

describe("Sensor Service", () => {
    it("create SensorDTO with all fields", () => {
        const macAddress = "00:11:22:33:44:66";
        const name = "TH01";
        const description = "External thermometer";
        const variable = "temperature";
        const unit = "C";
        const SensorDTO = createSensorDTO(macAddress, name, description, variable, unit);

        expect(SensorDTO).toEqual({
            macAddress,
            name,
            description,
            variable,
            unit
        });
    });

    it("create SensorDTO with only required fields", () => {
        const macAddress = "00:11:22:33:44:66";

        const sensorDTO = createSensorDTO(macAddress);

        expect(sensorDTO).toEqual({
            macAddress,
            name: undefined,
            description: undefined,
            variable: undefined,
            unit: undefined
        });
    });
/*
    it("map SensorDAOToDTO with measurements", () => {
        const networkDAO = new NetworkDAO();
        networkDAO.code = "Net1";
        const gatewayDAO = new GatewayDAO();
        gatewayDAO.macAddress = "00:11:22:33:00:00";
        gatewayDAO.network = networkDAO;
        const sensorDAO = new SensorDAO();
        sensorDAO.id = 1;
        sensorDAO.macAddress = "00:11:22:33:44:66";
        sensorDAO.name = "TH01";
        sensorDAO.description = "External thermometer";
        sensorDAO.variable = "temperature";
        sensorDAO.unit = "C"
        sensorDAO.gateway = gatewayDAO;
        sensorDAO.measurements = [
            {
                id: 1,
                value: 22,
                isOutlier: true,
                createdAt: new Date("2025"),
                sensor: sensorDAO
            }
        ];
        const sensorDTO = mapSensorDAOToDTO(sensorDAO);

        expect(sensorDTO).toEqual({
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C",
            measurements: [
                {
                    value: 22,
                    isOutlier: true,
                    createdAt: "2025",
                }
            ],
        });
    });
*/
    it("map SensorDAOToDTO without measurements", () => {
        const networkDAO = new NetworkDAO();
        networkDAO.code = "Net1";
        const gatewayDAO = new GatewayDAO();
        gatewayDAO.macAddress = "00:11:22:33:00:00";
        gatewayDAO.network = networkDAO;
        const sensorDAO = new SensorDAO();
        sensorDAO.id = 1;
        sensorDAO.macAddress = "00:11:22:33:44:66";
        sensorDAO.name = "TH01";
        sensorDAO.description = "External thermometer";
        sensorDAO.variable = "temperature";
        sensorDAO.unit = "C"
        sensorDAO.gateway = gatewayDAO;

        const sensorDTO = mapSensorDAOToDTO(sensorDAO);

        expect(sensorDTO).toEqual({
            macAddress: "00:11:22:33:44:66",
            name: "TH01",
            description: "External thermometer",
            variable: "temperature",
            unit: "C",
        });
    });
});
