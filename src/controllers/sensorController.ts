import { Sensor as SensorDTO } from "@dto/Sensor";
import { SensorRepository } from "@repositories/SensorRepository";
import { mapSensorDAOToDTO } from "@services/mapperService";

export async function getAllSensors(gatewayMac: string): Promise<SensorDTO[]> {
    const sensorRepo = new SensorRepository();
    return (await sensorRepo.getAllSensorsByGateway(gatewayMac)).map(mapSensorDAOToDTO);
}

export async function createSensor(gatewayMac: string, sensorDto: SensorDTO): Promise<void> {
    const sensorRepo = new SensorRepository();

    await sensorRepo.createSensor(
        gatewayMac, 
        sensorDto.macAddress, 
        sensorDto.name,
        sensorDto.description,
        sensorDto.variable,
        sensorDto.unit
    ); 
}

export async function getSensor(macAddress: string): Promise<SensorDTO> {
    const sensorRepo = new SensorRepository();
    return mapSensorDAOToDTO(await sensorRepo.getSensorByMac(macAddress));
}

export async function updateSensor(macAddress: string, sensorDto: SensorDTO): Promise<void> {
    const sensorRepo = new SensorRepository();
    await sensorRepo.updateSensor(
        macAddress,
        sensorDto.macAddress, 
        sensorDto.name,
        sensorDto.description,
        sensorDto.variable,
        sensorDto.unit
    );
}

export async function deleteSensor(macAddress: string): Promise<void> {
    const sensorRepo = new SensorRepository();
    await sensorRepo.deleteSensor(macAddress); 
}

