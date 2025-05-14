import { AppDataSource } from "@database";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { Between, In, Repository } from "typeorm";
import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorDAO } from "@models/dao/SensorDAO";
import { parseISODateParamToUTC } from "@utils";
import { computeMeasurementsStats } from "@services/statsService";
import {Stats as StatsDTO} from "@models/dto/Stats";
import { isOutlier } from "@services/isOutlierService";

export class MeasurementRepository {
    private repo : Repository<MeasurementDAO>;
    constructor() {
        this.repo = AppDataSource.getRepository(MeasurementDAO);
    }

    async storeMeasurement(sensorMac:string,value?:number, createdAt?:Date
    ): Promise<MeasurementDAO> {
        //const sensor= await this.sensorRepository.getSensorByMac(networkCode,gatewayMac,sensorMac);
        //secondo il sensorRepository di edo: e tolgo gli altri parametri
        const sensorRepository = new SensorRepository();
        const sensor= await sensorRepository.getSensorByMac(sensorMac);
        const measurements=await this.getAllMeasurementsOfSensor(sensor.id);
        let outlier=false;
        if(measurements.length!==0){
            //controllo se il valore è outlier
            const stats:StatsDTO=computeMeasurementsStats(measurements);
            outlier= isOutlier(value,stats);
        
            //devo ricontrollare ad ogni inserimento se il valore è outlier
            for (const m of measurements) {
                const correctOutlier = isOutlier(m.value, stats);
                if (m.isOutlier !== correctOutlier) {
                    m.isOutlier = correctOutlier;
                    await this.repo.update(m.id, { isOutlier: correctOutlier });
                }
            }
        }
        
        //devo convertire la data in UTC??
        const timeStamp=parseISODateParamToUTC(createdAt ?? new Date());
        return this.repo.save({
                createdAt: timeStamp,  
                value: value?? 0,
                isOutlier: outlier,
                sensor: Promise.resolve(sensor)
        })         
        
    }

    async getAllMeasurementsOfSensor(sensorId:number): 
    Promise<MeasurementDAO[]> {
          
        const whereClause: any = {
            sensor: sensorId,
        };
        
        const measurements = await this.repo.find({
            relations: {
                sensor: true
            },
            where: whereClause
        });

        return measurements;
    }

    //tolto lo storeMeasurement poi gli altri metodi restituisono sempre le stats, cioè 
    // il MeasurmentsDTO

    async getMeasurementsByNetworkCode(networkCode:string,startDate?:string,endDate?:string
        ,sensorMacs?:string[]):
     Promise<MeasurementDAO[]> {
        //devo convertire la data in UTC??
        
        const gateways=await this.gatewayRepository.getGatewaysByNetworkCode(networkCode);
        let sensors: SensorDAO[] = [];
        const sensorRepository = new SensorRepository();
        for (const gateway of gateways) {
            const sensorsOfGateway = await sensorRepository.getAllSensorsByGateway(gateway.macAddress);
            //const sensorsOfGateway = await this.sensorRepository.getAllSensorsByGateway(gateway.macAddress);
            sensors = sensors.concat(sensorsOfGateway);
        }
        const validSensorMacs = sensors.map(sensor => sensor.macAddress);
        const filteredSensorMacs = sensorMacs?.filter(mac => validSensorMacs.includes(mac));
        const whereClause: any = {
            sensor: In(sensors.map(sensor => sensor.id)),
            //createdAt: Between(startDate, endDate)  
            //createdAt: Between(startDateUTC, endDateUTC)
        };
        if (startDate && endDate) {
            const startDateUTC = parseISODateParamToUTC(startDate);
            const endDateUTC = parseISODateParamToUTC(endDate);
            whereClause.createdAt = Between(startDateUTC, endDateUTC);
        }

        if (filteredSensorMacs && filteredSensorMacs.length > 0) {
            //sensors = sensors.filter(sensor => sensorMacs.includes(sensor.macAddress));
            const filteredSensorIds = sensors.filter(sensor => filteredSensorMacs?.includes(sensor.macAddress))
            .map(sensor => sensor.id);
            whereClause.sensor = In(filteredSensorIds);
        }
        
        const measurements = await this.repo.find({
            relations: {
                sensor: true
            },
            where: whereClause
        });

        return measurements;
    }

    //il metodo getStatsByNetworkCode lo implemento nel controller dove uso i services per calcolare le stats
    //faccio attenzione al ritorno (sensorMAC+stats)

    async getOutliersByNetworkCode(networkCode:string,startDate?:string,endDate?:string,sensorMacs?:string[]):
    Promise<MeasurementDAO[]> {
        //devo convertire la data in UTC??
        
        const gateways=await this.gatewayRepository.getGatewaysByNetworkCode(networkCode);
        
        let sensors: SensorDAO[] = [];
        const sensorRepository = new SensorRepository();
        for (const gateway of gateways) {
            const sensorsOfGateway =await sensorRepository.getAllSensorsByGateway(gateway.macAddress);
            //const sensorsOfGateway = await this.sensorRepository.getAllSensorsByGateway(gateway.macAddress);

            sensors = sensors.concat(sensorsOfGateway);
        }

        const validSensorMacs = sensors.map(sensor => sensor.macAddress);
        const filteredSensorMacs = sensorMacs?.filter(mac => validSensorMacs.includes(mac));
        const whereClause: any = {
            sensor: In(sensors.map(sensor => sensor.id)),
            isOutlier: true,
            //createdAt: Between(startDate, endDate)  
            //createdAt: Between(startDateUTC, endDateUTC)
        };

        if (startDate && endDate) {
            const startDateUTC = parseISODateParamToUTC(startDate);
            const endDateUTC = parseISODateParamToUTC(endDate);
            whereClause.createdAt = Between(startDateUTC, endDateUTC);
        }

        if (filteredSensorMacs && filteredSensorMacs.length > 0) {
            //sensors = sensors.filter(sensor => sensorMacs.includes(sensor.macAddress));
            const filteredSensorIds = sensors.filter(sensor => filteredSensorMacs?.includes(sensor.macAddress))
            .map(sensor => sensor.id);
            whereClause.sensor = In(filteredSensorIds);
        }
        
        const measurements = await this.repo.find({
            relations: {
                sensor: true
            },
            where: whereClause
        });

        return measurements;
    }

    //non so se le whereClause sono giuste

    async getMeasurementsBySensorMac(sensorMac:string,startDate?:string,endDate?:string): Promise<MeasurementDAO[]> {
        //devo convertire la data in UTC??
        const sensorRepository = new SensorRepository();
       const sensor= await sensorRepository.getSensorByMac(sensorMac);
        // const sensor= await this.sensorRepository.getSensorByMac(sensorMac);

        const whereClause: any = {
            sensor: sensor.id,
            //createdAt: Between(startDate, endDate)
            //createdAt: Between(startDateUTC, endDateUTC)
        };

        if (startDate && endDate) {
            const startDateUTC = parseISODateParamToUTC(startDate);
            const endDateUTC = parseISODateParamToUTC(endDate);
            whereClause.createdAt = Between(startDateUTC, endDateUTC);
        }
        
        const measurements = await this.repo.find({
            relations: {
                sensor: true
            },
            where: whereClause
        });

        return measurements;
    }

    async getOutliersBySensorMac(sensorMac:string,startDate?:string,endDate?:string): Promise<MeasurementDAO[]> {
        //devo convertire la data in UTC??
        const startDateUTC = parseISODateParamToUTC(startDate);
        const endDateUTC = parseISODateParamToUTC(endDate);
        const sensorRepository = new SensorRepository();
        const sensor= await sensorRepository.getSensorByMac(sensorMac);
        // const sensor= await this.sensorRepository.getSensorByMac(sensorMac);

        const whereClause: any = {
            sensor: sensor.id,
            isOutlier: true,
            //createdAt: Between(startDate, endDate)
            //createdAt: Between(startDateUTC, endDateUTC)
        };

        if (startDate && endDate) {
            const startDateUTC = parseISODateParamToUTC(startDate);
            const endDateUTC = parseISODateParamToUTC(endDate);
            whereClause.createdAt = Between(startDateUTC, endDateUTC);
        }
        
        const measurements = await this.repo.find({
            relations: {
                sensor: true
            },
            where: whereClause
        });

        return measurements;
    }
}