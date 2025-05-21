import { Sensor as SensorDTO } from "@dto/Sensor";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { mapSensorDAOToDTO } from "@services/mapperService";

export async function getAllSensors(networkCode: string, gatewayMac: string): Promise<SensorDTO[]> {
    await checkPath(networkCode, gatewayMac);
    const sensorRepo = new SensorRepository();
    return (await sensorRepo.getAllSensorsByGateway(gatewayMac)).map(mapSensorDAOToDTO);
}

export async function createSensor(networkCode: string, gatewayMac: string, sensorDto: SensorDTO): Promise<void> {
    await checkPath(networkCode, gatewayMac);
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

export async function getSensor(networkCode: string, gatewayMac: string, macAddress: string): Promise<SensorDTO> {
    await checkPath(networkCode, gatewayMac);
    const sensorRepo = new SensorRepository();
    return mapSensorDAOToDTO(await sensorRepo.getSensorByMac(gatewayMac, macAddress));
}

export async function updateSensor(networkCode: string, gatewayMac: string, macAddress: string, sensorDto: SensorDTO): Promise<void> {
    await checkPath(networkCode, gatewayMac);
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

export async function deleteSensor(networkCode: string, gatewayMac: string, macAddress: string): Promise<void> {
    await checkPath(networkCode, gatewayMac);
    const sensorRepo = new SensorRepository();
    await sensorRepo.deleteSensor(gatewayMac, macAddress); 
}

async function checkPath(
  networkCode: string,
  gatewayMac: string,
): Promise<void> {
  const networkRepo = new NetworkRepository();
  const gatewayRepo = new GatewayRepository();
  await networkRepo.getNetworkByCode(networkCode);
  await gatewayRepo.getGatewayByMac(networkCode, gatewayMac);
}