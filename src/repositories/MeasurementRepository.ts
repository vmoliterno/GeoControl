import { AppDataSource } from "@database";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { Between, In, Repository } from "typeorm";
import { sensorRepository } from "@repositories/SensorRepository";
import { gatewayRepository } from "@repositories/GatewayRepository";
import { SensorDAO } from "@models/dao/SensorDAO";
import { create } from "domain";

export class MeasurementRepository {
    private repo : Repository<MeasurementDAO>;
    constructor() {
        this.repo = AppDataSource.getRepository(MeasurementDAO);
    }

    async storeMeasurement(networkCode:string,gatewayMac:string, sensorMac:string,
        value?:number, isOutlier?:boolean, createdAt?:Date
    ): Promise<MeasurementDAO> {
        const sensor= await this.sensorRepository.getSensorByMac(networkCode,gatewayMac,sensorMac); 
        if(sensor){
            return this.repo.save({
                createdAt: createdAt? createdAt : new Date(),
                value: value? value : 0,
                isOutlier: isOutlier? isOutlier : false,
                sensor: sensor
            })
        }  
        
    }

    //tolto lo storeMeasurement poi gli altri metodi restituisono sempre le stats

    async getMeasurementsByNetworkCode(networkCode:string,startDate:string,endDate:string):
     Promise<MeasurementDAO[]> {
        const gateways=await this.gatewayRepository.getGatewaysByNetworkCode(networkCode);
        let sensors: SensorDAO[] = [];

        for (const gateway of gateways) {
            const sensorsOfGateway = await this.sensorRepository.getSensorsByGatewayMac(gateway.macAddress);
            sensors = sensors.concat(sensorsOfGateway);
        }

        const whereClause: any = {
            sensor: In(sensors.map(sensor => sensor.id)),
            createdAt: Between(startDate, endDate)  
        };
        
        const measurements = await this.repo.find({
            where: whereClause
        });

        return measurements;
    }

    //il metodo getStatsByNetworkCode lo implemento nel controller dove uso i services per calcolare le stats
    //faccio attenzione al ritorno (sensorMAC+stats)

    async getOutliersByNetworkCode(networkCode:string,startDate:string,endDate:string,sensorMacs?:string[]):
    Promise<MeasurementDAO[]> {
        const gateways=await this.gatewayRepository.getGatewaysByNetworkCode(networkCode);
        let sensors: SensorDAO[] = [];

        for (const gateway of gateways) {
            const sensorsOfGateway = await this.sensorRepository.getSensorsByGatewayMac(gateway.macAddress);
            sensors = sensors.concat(sensorsOfGateway);
        }

        if (sensorMacs && sensorMacs.length > 0) {
            sensors = sensors.filter(sensor => sensorMacs.includes(sensor.macAddress));
        }

        const whereClause: any = {
            sensor: In(sensors.map(sensor => sensor.id)),
            isOutlier: true,
            createdAt: Between(startDate, endDate)
        };
        
        const measurements = await this.repo.find({
            where: whereClause
        });

        return measurements;
    }

    //non so se le whereClause sono giuste

    async getMeasurementsBySensorMac(networkCode:string,gatewayMac:string,sensorMac:string,
        startDate:string,endDate:string): Promise<MeasurementDAO[]> {
        const sensor= await this.sensorRepository.getSensorByMac(networkCode,gatewayMac,sensorMac);
        const whereClause: any = {
            sensor: sensor.id,
            createdAt: Between(startDate, endDate)
        };
        
        const measurements = await this.repo.find({
            where: whereClause
        });

        return measurements;
    }

    async getOutliersBySensorMac(networkCode:string,gatewayMac:string,sensorMac:string,
        startDate:string,endDate:string): Promise<MeasurementDAO[]> {
        const sensor= await this.sensorRepository.getSensorByMac(networkCode,gatewayMac,sensorMac);
        const whereClause: any = {
            sensor: sensor.id,
            isOutlier: true,
            createdAt: Between(startDate, endDate)
        };
        
        const measurements = await this.repo.find({
            where: whereClause
        });

        return measurements;
    }
}