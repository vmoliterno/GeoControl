import { Token as TokenDTO } from "@dto/Token";
import { User as UserDTO } from "@dto/User";
import { Network as NetworkDTO } from "@dto/Network";
import {NetworkDAO} from "@dao/NetworkDAO"
import { UserDAO } from "@models/dao/UserDAO";
import { Sensor as SensorDTO } from "@dto/Sensor";
import { SensorDAO } from "@models/dao/SensorDAO";
import { ErrorDTO } from "@models/dto/ErrorDTO";
import { UserType } from "@models/UserType";
import { Measurement as MeasurementDTO } from "@dto/Measurement";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { Measurements as MeasurementsDTO } from "@dto/Measurements";
import { Stats as StatsDTO } from "@dto/Stats";
import { GatewayDAO } from "@models/dao/GatewayDAO";  
import { Gateway as GatewayDTO } from "@dto/Gateway";

export function createErrorDTO(
  code: number,
  message?: string,
  name?: string
): ErrorDTO {
  return removeNullAttributes({
    code,
    name,
    message,
  }) as ErrorDTO;
}

export function createTokenDTO(token: string): TokenDTO {
  return removeNullAttributes({
    token: token,
  }) as TokenDTO;
}

export function createUserDTO(
  username: string,
  type: UserType,
  password?: string
): UserDTO {
  return removeNullAttributes({
    username,
    type,
    password,
  }) as UserDTO;
}

export function mapUserDAOToDTO(userDAO: UserDAO): UserDTO {
  return createUserDTO(userDAO.username, userDAO.type);
}

export function createSensorDTO(
  macAddress: string,
  name?: string,
  description?: string,  
  variable?: string,
  unit?: string
): SensorDTO {
  return removeNullAttributes({
    macAddress,
    name,
    description,
    variable,
    unit
  }) as SensorDTO;
}

export function mapSensorDAOToDTO(sensorDAO: SensorDAO): SensorDTO {
  return createSensorDTO(
    sensorDAO.macAddress,
    sensorDAO.name,
    sensorDAO.description,
    sensorDAO.variable,
    sensorDAO.unit
  );
}

function removeNullAttributes<T>(dto: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(dto).filter(
      ([_, value]) =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length > 0)
    )
  ) as Partial<T>;
}

export function createNetworkDTO(
  code: string,
  name?: string,
  description?: string,
  gateways?: GatewayDTO[]
): NetworkDTO {
  return removeNullAttributes({
    code,
    name,
    description, 
    gateways
  }) as NetworkDTO;
}

export function mapNetworkDAOToDTO(networkDAO: NetworkDAO): NetworkDTO {
  /*
  if(networkDAO.gateways){
    return createNetworkDTO(networkDAO.code, networkDAO.name, networkDAO.description, 
     networkDAO.gateways.map((g)=>mapGatewayDAOToDTO(g))
  );
  }
  return createNetworkDTO(networkDAO.code, networkDAO.name, networkDAO.description
  );
  */
  return createNetworkDTO(networkDAO.code, networkDAO.name, networkDAO.description, 
     networkDAO.gateways.map((g)=>mapGatewayDAOToDTO(g))
  );
}

export function createGatewayDTO(
  macAddress?: string,
  name?: string,
  description?: string,
  sensors?: Array<any>
): any {
  return removeNullAttributes({
    macAddress,
    name,
    description,
    sensors,
  });
}

export function mapGatewayDAOToDTO(gatewayDAO: GatewayDAO): GatewayDTO {
  if(gatewayDAO.sensors){
    return createGatewayDTO(
    gatewayDAO.macAddress,
    gatewayDAO.name,
    gatewayDAO.description,
    gatewayDAO.sensors.map((s)=>mapSensorDAOToDTO(s))
  );
  }
  return createGatewayDTO(
    gatewayDAO.macAddress,
    gatewayDAO.name,
    gatewayDAO.description,
    //gatewayDAO.sensors.map((s)=>mapSensorDAOToDTO(s))
  );
}

function createMeasurmentDTO(
  createdAt: Date,
  value: number,
  isOutlier?: boolean
): MeasurementDTO {
  return removeNullAttributes({
    createdAt,
    value,
    isOutlier,
  }) as MeasurementDTO;
}

function createMeasurmentsDTO(
  sensorMacAddress: string,
  stats?: StatsDTO,
  measurments?: Array<MeasurementDTO>
): MeasurementsDTO {
  return removeNullAttributes({
    sensorMacAddress,
    stats,
    measurments,
  }) as MeasurementsDTO;
}

function mapMeasurmentDAOToDTO(measurement: MeasurementDAO): MeasurementDTO {
  return createMeasurmentDTO(
    measurement.createdAt,
    measurement.value,
    measurement.isOutlier
  );
}

//devo mettere l'async perche' il measurement.sensor e' una promise
//e quindi devo aspettare che venga risolta per ottenere il macAddress
export async function mapMeasurementsToDTO(
  sensorMac: string,
  measurements: MeasurementDAO[],
  stats: StatsDTO
): Promise<MeasurementsDTO> {
  if(measurements===undefined){
    return{
      sensorMacAddress:sensorMac,
      stats:stats,
      measurements:undefined
    }
  }
  else if (measurements.length === 0) {
    return {
      sensorMacAddress: sensorMac,
      stats: undefined,
      measurements: undefined,
    };
  }
  const mappedMeasurements = measurements.map((measurement) =>
    mapMeasurmentDAOToDTO(measurement)
  );

  return createMeasurmentsDTO(sensorMac, stats, mappedMeasurements);
}
