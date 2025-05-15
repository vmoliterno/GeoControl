import {Measurements as MeasurementsDTO} from '@dto/Measurements'
import {Stats as StatsDTO} from '@dto/Stats'
import {MeasurementRepository} from '@repositories/MeasurementRepository'
import {computeMeasurementsStats} from '@services/statsService'
import {mapMeasurementsToDTO} from '@services/mapperService'
import {MeasurementDAO} from '@models/dao/MeasurementDAO'

export async function getMeasurementsByNetworkCode(networkCode:string,startDate?:string,endDate?:string,
    sensorMacs?:string[]):
 Promise<MeasurementsDTO[]> {
    const measurementRepo = new MeasurementRepository();
    const measurements=await measurementRepo.getMeasurementsByNetworkCode(networkCode,startDate,endDate,sensorMacs);
    
    const sensorsMeasurements: Record<string, MeasurementDAO[]> = {};

    for (const m of measurements) {
        const mac = await m.sensor.then((sensor) => sensor.macAddress);
        if (!sensorsMeasurements[mac]) {
            sensorsMeasurements[mac] = [];
        }
        sensorsMeasurements[mac].push(m);
    }

    // Mappatura in MeasurementsDTO[]
    const result: MeasurementsDTO[] = [];
    for (const mac in sensorsMeasurements) {
        const sensorMeasurements = sensorsMeasurements[mac];
        const stats = computeMeasurementsStats(sensorMeasurements);
        const measurements = await mapMeasurementsToDTO(mac,sensorMeasurements, stats);
        result.push(measurements);
    }

  return result;
}

export async function getStatsByNetworkCode(networkCode:string,startDate?:string,endDate?:string,
    sensorMacs?:string[]):
 Promise<{sensorMac:string,stats:StatsDTO}[]> {
    const measurementRepo = new MeasurementRepository();
    const measurements=await measurementRepo.getMeasurementsByNetworkCode(networkCode,startDate,endDate,sensorMacs);
    
    const sensorsMeasurements: Record<string, MeasurementDAO[]> = {};

    for (const m of measurements) {
        const mac = await m.sensor.then((sensor) => sensor.macAddress);
        if (!sensorsMeasurements[mac]) {
            sensorsMeasurements[mac] = [];
        }
        sensorsMeasurements[mac].push(m);
    }

    
    // Mappatura in StatsDTO[]
    const result: {sensorMac:string, stats:StatsDTO}[] = [];
    for (const mac in sensorsMeasurements) {
        const sensorMeasurements = sensorsMeasurements[mac];
        const stats = computeMeasurementsStats(sensorMeasurements);
        result.push({sensorMac:mac,stats:stats});
    }

  return result;
}

export async function getOutliersByNetworkCode(networkCode:string,startDate?:string,endDate?:string,
    sensorMacs?:string[]):Promise<MeasurementsDTO[]> {
    const measurementRepo = new MeasurementRepository();
    const measurements=await measurementRepo.getOutliersByNetworkCode(networkCode,startDate,endDate,sensorMacs);
    const sensorsMeasurements: Record<string, MeasurementDAO[]> = {};
    for (const m of measurements) {
        const mac = await m.sensor.then((sensor) => sensor.macAddress);
        if (!sensorsMeasurements[mac]) {
            sensorsMeasurements[mac] = [];
        }
        sensorsMeasurements[mac].push(m);
    }

    // Mappatura in MeasurementsDTO[]
    const result: MeasurementsDTO[] = [];
    for (const mac in sensorsMeasurements) {
        const sensorMeasurements = sensorsMeasurements[mac];
        const stats = computeMeasurementsStats(sensorMeasurements);
        const measurements = await mapMeasurementsToDTO(mac,sensorMeasurements, stats);
        result.push(measurements);
    }

    return result;
}

export async function storeMeasurement(sensorMac:string,value?:number, createdAt?:Date
): Promise<void> {
    const measurementRepo = new MeasurementRepository();
    await measurementRepo.storeMeasurement(sensorMac,value,createdAt);
}

export async function getMeasurementsBySensorMac(sensorMac:string,startDate?:string,endDate?:string):
 Promise<MeasurementsDTO> {
    const measurementRepo = new MeasurementRepository();
    const measurements=await measurementRepo.getMeasurementsBySensorMac(sensorMac,startDate,endDate)
    const stats:StatsDTO=computeMeasurementsStats(measurements);
    return mapMeasurementsToDTO(sensorMac,measurements,stats);
}

export async function getStatsBySensorMac(sensorMac:string,startDate?:string,endDate?:string):
 Promise<StatsDTO> {
    const measurementRepo = new MeasurementRepository();
    const measurements=await measurementRepo.getMeasurementsBySensorMac(sensorMac,startDate,endDate)
    return computeMeasurementsStats(measurements);
}

export async function getOutliersBySensorMac(sensorMac:string,startDate?:string,endDate?:string):
    Promise<MeasurementsDTO> {
        const measurementRepo = new MeasurementRepository();
        const measurements=await measurementRepo.getOutliersBySensorMac(sensorMac,startDate,endDate)
        const stats:StatsDTO=computeMeasurementsStats(measurements);
        return mapMeasurementsToDTO(sensorMac,measurements,stats);
    }