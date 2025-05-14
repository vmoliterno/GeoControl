import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";
import { NetworkRepository } from "@repositories/NetworkRepository";

export class GatewayRepository {
    private repo: Repository<GatewayDAO>;
    private networkRepo: NetworkRepository;

    constructor() {
        this.repo = AppDataSource.getRepository(GatewayDAO);
        this.networkRepo = new NetworkRepository();
    }

    async getAllGatewaysByNetwork(networkCode: string): Promise<GatewayDAO[]> {
        return this.repo.find({
            relations: {
                network: true,    
            },
            where: {
                network: {
                    code: networkCode,
                },
            },
        })
    }

    async createGateway(
        networkCode: string,
        macAddress: string,
        name?: string,
        description?: string,
    ): Promise<GatewayDAO> {
        throwConflictIfFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Gateway with macAddress '${macAddress}' already exists`
        );

        //mi serve la funzione per prendere l'id del network dal MAC
        const network = await this.networkRepo.getNetworkByCode(networkCode);

        return this.repo.save({
            macAddress: macAddress,
            network: Promise.resolve(network),
            name: name || undefined,
            description: description || undefined,
        });
    }

    async getGatewayByMac(macAddress: string): Promise<GatewayDAO> {
        return findOrThrowNotFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Gateway with macAddress '${macAddress}' not found`
        );
    }

    //macAddress is needed to find whic gateway update
    async updateGateway(
        macAddress: string,
        newMacAddress?: string,
        name?: string,
        description?: string,
    ): Promise<void> {
        const gateway = findOrThrowNotFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Gateway with macAddress '${macAddress}' not found`
        );

        if(gateway !== undefined){
            await this.repo.update(
                gateway.id,
                {
                macAddress: newMacAddress || gateway.macAddress,
                name: name || gateway.name,
                description: description || gateway.description,
                }
            );
        }
        
    }

    async deleteGateway(macAddress: string): Promise<void> {
        await this.repo.remove(await this.getGatewayByMac(macAddress));
    }

}