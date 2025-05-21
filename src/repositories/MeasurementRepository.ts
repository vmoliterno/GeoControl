import { AppDataSource } from "@database";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { Between, In, Repository } from "typeorm";
import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorDAO } from "@models/dao/SensorDAO";
import { parseISODateParamToUTC } from "@utils";
import { computeMeasurementsStats,isOutlier } from "@services/statsService";
import {Stats as StatsDTO} from "@models/dto/Stats";
import { NetworkRepository } from "./NetworkRepository";
import { findOrThrowNotFound } from "@utils";
import { GatewayDAO } from "@models/dao/GatewayDAO";


export class MeasurementRepository {
    private repo : Repository<MeasurementDAO>;
    //private sensorRepository: SensorRepository;
    private sensorRepository: Repository<SensorDAO>;
    //private gatewayRepository: GatewayRepository;
    private gatewayRepository: Repository<GatewayDAO>;
    private networkRepository: NetworkRepository
    constructor() {
        this.repo = AppDataSource.getRepository(MeasurementDAO);
        //this.sensorRepository = new SensorRepository();
        this.sensorRepository=AppDataSource.getRepository(SensorDAO);
        //this.gatewayRepository = new GatewayRepository();
        this.gatewayRepository=AppDataSource.getRepository(GatewayDAO);
        this.networkRepository=new NetworkRepository();
    }

    async storeMeasurement(sensorMac:string,value?:number,
         createdAt?:string
    ): Promise<MeasurementDAO> {
        //const network=await this.networkRepository.getNetworkByCode(networkCode);
        //const gateway=await this.gatewayRepository.getGatewayByMac(gatewayMac);       
        //const sensor= await this.sensorRepository.getSensorByMac(sensorMac);
        const sensor=findOrThrowNotFound(
                    await this.sensorRepository.find({ where: { macAddress:sensorMac } }),
                    () => true,
                    `Sensor with macAddress '${sensorMac}' not found`
                );
        //const measurements=await this.getAllMeasurementsOfSensor(sensorMac);
        const measurements=await this.getMeasurementsBySensorMac(sensorMac);
        let outlier=false;
        if(measurements.length!==0){
            //controllo se il valore è outlier
            const stats:StatsDTO=computeMeasurementsStats(measurements,value);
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
        
        const timeStamp = createdAt ? parseISODateParamToUTC(createdAt) : new Date();
        return this.repo.save({
                createdAt: timeStamp,
                value: value ?? 0,
                isOutlier: outlier,
                sensor: sensor
        });
    }


    async getMeasurementsByNetworkCode(networkCode:string,startDate?:string,endDate?:string
        ,sensorMacs?:string[]):
     Promise<{sensorMacs:string;measurements:MeasurementDAO[]}[]> {
        //const network=await this.networkRepository.getNetworkByCode(networkCode);
        //const gateways=await this.gatewayRepository.getAllGatewaysByNetwork(networkCode);
        const gateways=await this.gatewayRepository.find({
            relations: {
                network: true,    
            },
            where: {
                network: {
                    code: networkCode,
                },
            },
        });

        let sensors: SensorDAO[] = [];
        
        for (const gateway of gateways) {
            //const sensorsOfGateway = await this.sensorRepository.getAllSensorsByGateway(gateway.macAddress);
            const sensorsOfGateway=await this.sensorRepository.find({
                relations: {
                    gateway: true,    
                },
                where: {
                    gateway: {
                        macAddress: gateway.macAddress,
                    },
                },
            })
            sensors = sensors.concat(sensorsOfGateway);
        }
        const validSensorMacs = sensors.map(sensor => sensor.macAddress);
        const filteredSensorMacs = sensorMacs? validSensorMacs.filter(mac => sensorMacs.includes(mac)) : validSensorMacs;
        let whereClause: any = {
            sensor: {
                macAddress:In(filteredSensorMacs)
            }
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

        //return measurements;
        const grouped: Record<string, MeasurementDAO[]> = {};
        for (const m of measurements) {
            const mac = m.sensor.macAddress;
            if (!grouped[mac]) {
            grouped[mac] = [];
            }
            grouped[mac].push(m);
        }

        const result: { sensorMacs: string; measurements: MeasurementDAO[] }[] = [];

        for (const mac of filteredSensorMacs) {
            result.push({
            sensorMacs: mac,
            measurements: grouped[mac] ?? [] // array vuoto se non ci sono misurazioni
            });
        }

        return result;

    }

    async getOutliersByNetworkCode(networkCode:string,startDate?:string,endDate?:string,sensorMacs?:string[]):
    Promise<{sensorMacs:string;measurements:MeasurementDAO[]}[]> { 
        //const network=await this.networkRepository.getNetworkByCode(networkCode);       
        //const gateways=await this.gatewayRepository.getAllGatewaysByNetwork(networkCode);
        const gateways=await this.gatewayRepository.find({
            relations: {
                network: true,    
            },
            where: {
                network: {
                    code: networkCode,
                },
            },
        });
        let sensors: SensorDAO[] = [];
        
        for (const gateway of gateways) {
            //const sensorsOfGateway =await this.sensorRepository.getAllSensorsByGateway(gateway.macAddress);
            const sensorsOfGateway=await this.sensorRepository.find({
            relations: {
                gateway: true,    
            },
            where: {
                gateway: {
                    macAddress: gateway.macAddress,
                    },
                },
            })
            sensors = sensors.concat(sensorsOfGateway);
        }

        const validSensorMacs = sensors.map(sensor => sensor.macAddress);
        const filteredSensorMacs = sensorMacs? validSensorMacs.filter(mac => sensorMacs.includes(mac)) : validSensorMacs;
        const whereClause: any = {
            sensor: {
                macAddress:In(filteredSensorMacs),
            },
            isOutlier: true,
           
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

        //return measurements;
        const grouped: Record<string, MeasurementDAO[]> = {};
        for (const m of measurements) {
            const mac = m.sensor.macAddress;
            if (!grouped[mac]) {
            grouped[mac] = [];
            }
            grouped[mac].push(m);
        }

        const result: { sensorMacs: string; measurements: MeasurementDAO[] }[] = [];
        
        for (const mac of filteredSensorMacs) {
            result.push({
            sensorMacs: mac,
            measurements: grouped[mac] ?? [] // array vuoto se non ci sono misurazioni
            });
        }

        return result;
    }

    async getMeasurementsBySensorMac(sensorMac:string,startDate?:string,endDate?:string): Promise<MeasurementDAO[]> {
        //const network=await this.networkRepository.getNetworkByCode(networkCode);
        //const gateway=await this.gatewayRepository.getGatewayByMac(gatewayMac);
        //const sensor= await this.sensorRepository.getSensorByMac(sensorMac);
        const whereClause: any = {
            sensor:{
                macAddress:sensorMac,
            }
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
        //const network=await this.networkRepository.getNetworkByCode(networkCode);
        //const gateway=await this.gatewayRepository.getGatewayByMac(gatewayMac);
        //const sensor= await this.sensorRepository.getSensorByMac(sensorMac);
        const sensor=findOrThrowNotFound(
                    await this.sensorRepository.find({ where: { macAddress:sensorMac } }),
                    () => true,
                    `Sensor with macAddress '${sensorMac}' not found`
                );
        const whereClause: any = {
            sensor:{
                macAddress:sensorMac,
            },
            isOutlier: true,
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