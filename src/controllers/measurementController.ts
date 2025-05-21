import { Measurements as MeasurementsDTO } from "@dto/Measurements";
import { Stats as StatsDTO } from "@dto/Stats";
import { MeasurementRepository } from "@repositories/MeasurementRepository";
import { computeMeasurementsStats } from "@services/statsService";
import { mapMeasurementsToDTO } from "@services/mapperService";
import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";

export async function getMeasurementsByNetworkCode(
  networkCode: string,
  startDate?: string,
  endDate?: string,
  sensorMacs?: string[]
): Promise<MeasurementsDTO[]> {
  await checkPath(networkCode);
  const measurementRepo = new MeasurementRepository();
  const measurements = await measurementRepo.getMeasurementsByNetworkCode(
    networkCode,
    startDate,
    endDate,
    sensorMacs
  );

  // Mappatura in MeasurementsDTO[]
  const result: MeasurementsDTO[] = [];
  for (const m of measurements) {
    //const sensorMeasurements = sensorsMeasurements[mac];
    const stats = computeMeasurementsStats(m.measurements);
    const measurements = await mapMeasurementsToDTO(
      m.sensorMacs,
      m.measurements,
      stats
    );
    result.push(measurements);
  }

  return result;
}

export async function getStatsByNetworkCode(
  networkCode: string,
  startDate?: string,
  endDate?: string,
  sensorMacs?: string[]
)//: Promise<{ sensorMac: string; stats: StatsDTO }[]>
:Promise<MeasurementsDTO[]> {
  await checkPath(networkCode);
  const measurementRepo = new MeasurementRepository();
  const measurements = await measurementRepo.getMeasurementsByNetworkCode(
    networkCode,
    startDate,
    endDate,
    sensorMacs
  );


  // Mappatura in MeasurementsDTO[]
  const result: MeasurementsDTO[] = [];
  for (const m of measurements) {
    //const sensorMeasurements = sensorsMeasurements[mac];
    const stats = computeMeasurementsStats(m.measurements);
    const measurements = await mapMeasurementsToDTO(
      m.sensorMacs,
      undefined,
      stats
    );
    result.push(measurements);
  }

  return result;

}

export async function getOutliersByNetworkCode(
  networkCode: string,
  startDate?: string,
  endDate?: string,
  sensorMacs?: string[]
): Promise<MeasurementsDTO[]> {
  await checkPath(networkCode);
  const measurementRepo = new MeasurementRepository();
  //const measurements=await measurementRepo.getOutliersByNetworkCode(networkCode,startDate,endDate,sensorMacs);
  const measurements = await measurementRepo.getMeasurementsByNetworkCode(
    networkCode,
    startDate,
    endDate,
    sensorMacs
  );

  // Mappatura in MeasurementsDTO[]
  const result: MeasurementsDTO[] = [];
  for (const m of measurements) {
    //const sensorMeasurements = sensorsMeasurements[mac];
    const outliers = m.measurements.filter((m) => m.isOutlier);
    const stats = computeMeasurementsStats(m.measurements);
    const measurements = await mapMeasurementsToDTO(
      m.sensorMacs,
      outliers,
      stats
    );
    result.push(measurements);
  }

  return result;
}

export async function storeMeasurement(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  value?: number,
  createdAt?: string
): Promise<void> {
  await checkPath(networkCode, gatewayMac, sensorMac);
  const measurementRepo = new MeasurementRepository();
  await measurementRepo.storeMeasurement(sensorMac, value, createdAt);
}

export async function getMeasurementsBySensorMac(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<MeasurementsDTO> {
  await checkPath(networkCode, gatewayMac, sensorMac);
  const measurementRepo = new MeasurementRepository();
  const measurements = await measurementRepo.getMeasurementsBySensorMac(
    sensorMac,
    startDate,
    endDate
  );
  const stats: StatsDTO = computeMeasurementsStats(measurements);
  return mapMeasurementsToDTO(sensorMac, measurements, stats);
}

export async function getStatsBySensorMac(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<StatsDTO> {
  await checkPath(networkCode, gatewayMac, sensorMac);
  const measurementRepo = new MeasurementRepository();
  const measurements = await measurementRepo.getMeasurementsBySensorMac(
    sensorMac,
    startDate,
    endDate
  );
  return computeMeasurementsStats(measurements);
}

export async function getOutliersBySensorMac(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<MeasurementsDTO> {
	await checkPath(networkCode, gatewayMac, sensorMac);
  const measurementRepo = new MeasurementRepository();
  //const measurements=await measurementRepo.getOutliersBySensorMac(sensorMac,startDate,endDate)
  const measurements = await measurementRepo.getMeasurementsBySensorMac(
    sensorMac,
    startDate,
    endDate
  );
  const stats: StatsDTO = computeMeasurementsStats(measurements);
  const outliers = measurements.filter((m) => m.isOutlier);
  return mapMeasurementsToDTO(sensorMac, outliers, stats);
}

async function checkPath(
  networkCode: string,
  gatewayMac?: string,
  sensorMac?: string
): Promise<void> {
  const networkRepo = new NetworkRepository();
  const gatewayRepo = new GatewayRepository();
  const sensorRepo = new SensorRepository();
  await networkRepo.getNetworkByCode(networkCode);
  if (gatewayMac) await gatewayRepo.getGatewayByMac(networkCode, gatewayMac);
  if (sensorMac) await sensorRepo.getSensorByMac(gatewayMac, sensorMac);
}
