import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { NetworkDAO } from "@dao/NetworkDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";
import { GatewayDAO } from "@models/dao/GatewayDAO";


export class NetworkRepository {
    private repo: Repository<NetworkDAO>;
   
    constructor() {
        this.repo  = AppDataSource.getRepository(NetworkDAO)
    }


    getAllNetworks(): Promise<NetworkDAO[]> {
        return this.repo.find();
    }


    async createNetwork(
        code: string,
        name?: string,
        description?: string,
        gateways?: GatewayDAO[]
    ): Promise<NetworkDAO> {
        throwConflictIfFound(
          await this.repo.find({ where: { code } }),
          () => true,
          `Network with code '${code}' already exists`
        );

        return this.repo.save({
            code: code,
            name: name || undefined,
            description: description || undefined,
            gateways: gateways || undefined
        });
    }


    async getNetworkByCode(code: string): Promise<NetworkDAO> {
        return findOrThrowNotFound(
          await this.repo.find({ where: { code } }),
          () => true,
          `Network with code '${code}' not found`
        );
      }


    async updateNetwork(
        code: string,
        newCode?: string,
        newName?: string,
        newDescription?: string,
        
    ): Promise<void> {

        const network = findOrThrowNotFound(
            await this.repo.find({ where: { code } }),
            () => true,
            `Network with code '${code}' not found`
        );
        
        if(newCode){
            throwConflictIfFound( await this.repo.find({ where: { code: newCode } }), () => true,
                `Network with code '${newCode}' already exists`
            );
        }

        await this.repo.update(
            network.id, {
                code: newCode || network.code,
                name: newName || network.name,
                description: newDescription || network.description,
            }
        );
        
        
    }
   
    async deleteNetwork(code: string): Promise<void> {
    await this.repo.remove(await this.getNetworkByCode(code));
    }
}

