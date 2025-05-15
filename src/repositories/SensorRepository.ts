import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { SensorDAO } from "@models/dao/SensorDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { GatewayRepository } from "@repositories/GatewayRepository";

export class SensorRepository {
    private repo: Repository<SensorDAO>;
    private gatewayRepo: GatewayRepository;

    constructor() {
        this.repo = AppDataSource.getRepository(SensorDAO);
        this.gatewayRepo = new GatewayRepository();
    }

    async getAllSensorsByGateway(gatewayMac: string): Promise<SensorDAO[]> {
        await this.gatewayRepo.getGatewayByMac(gatewayMac);

        return this.repo.find({
            relations: {
                gateway: true,    
            },
            where: {
                gateway: {
                    macAddress: gatewayMac,
                },
            },
        })
    }

    async createSensor(
        gatewayMac: string,
        macAddress: string,
        name?: string,
        description?: string,
        variable?: string,
        unit?: string 
    ): Promise<SensorDAO> {
        throwConflictIfFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Sensor with macAddress '${macAddress}' already exists`
        );

        //mi serve la funzione per prendere l'id del gateway dal MAC
        const gateway = await this.gatewayRepo.getGatewayByMac(gatewayMac);
        console.log("gateway trovato:",gateway.id);

        const sensor = new SensorDAO();

        sensor.macAddress = macAddress;
        sensor.gateway = gateway;
        sensor.name = name || undefined;
        sensor.description = description || undefined;
        sensor.variable = variable || undefined;
        sensor.unit = unit || undefined;
        
        return await this.repo.save(sensor);
    }

    async getSensorByMac(macAddress: string): Promise<SensorDAO> {
        return findOrThrowNotFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Sensor with macAddress '${macAddress}' not found`
        );
    }

    //macAddress is needed to find which sensor update
    async updateSensor(
        macAddress: string,
        newMacAddress?: string,
        name?: string,
        description?: string,
        variable?: string,
        unit?: string
    ): Promise<void> {

        const sensor = findOrThrowNotFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Sensor with macAddress '${macAddress}' not found`
        );

        if(newMacAddress){
            throwConflictIfFound(
                await this.repo.find({ where: { macAddress: newMacAddress } }),
                () => true,
                `Sensor with macAddress '${newMacAddress}' already exists`
            );
        }

        await this.repo.update(
            sensor.id,
            {
            macAddress: newMacAddress || sensor.macAddress,
            name: name || sensor.name,
            description: description || sensor.description,
            variable: variable || sensor.variable,
            unit: unit || sensor.unit
            }
        );
        
    }

    async deleteSensor(macAddress: string): Promise<void> {
        await this.repo.remove(await this.getSensorByMac(macAddress));
    }

}