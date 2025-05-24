import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";

export class GatewayRepository {
  private repo: Repository<GatewayDAO>;
  private networkRepo: Repository<NetworkDAO>;

  constructor() {
    this.repo = AppDataSource.getRepository(GatewayDAO);
    this.networkRepo = AppDataSource.getRepository(NetworkDAO);
  }

  async getAllGatewaysByNetwork(networkCode: string): Promise<GatewayDAO[]> {
    const gateways = this.repo.find({
      relations: {
        network: true,
        sensors: true,
      },
      where: {
        network: {
          code: networkCode,
        },
      },
    });
    return gateways;
  }

  async createGateway(
    networkCode: string,
    macAddress: string,
    name?: string,
    description?: string
  ): Promise<GatewayDAO> {
    const network = findOrThrowNotFound(
      await this.networkRepo.find({ where: { code: networkCode } }),
      () => true,
      `Network with code '${networkCode}' not found`
    );

    throwConflictIfFound(
      await this.repo.find({ where: { macAddress } }),
      () => true,
      `Gateway with macAddress '${macAddress}' already exists`
    );

    const gateway = new GatewayDAO();
    gateway.macAddress = macAddress;
    gateway.network = network;
    gateway.name = name || undefined;
    gateway.description = description || undefined;
    return this.repo.save(gateway);
  }

  async getGatewayByMac(
    networkCode: string,
    macAddress: string
  ): Promise<GatewayDAO> {
    return findOrThrowNotFound(
      await this.repo.find({
        relations: {
          network: true,
          sensors: true,
        },
        where: { macAddress, network: { code: networkCode } },
      }),
      () => true,
      `Gateway with macAddress '${macAddress}' not found in network '${networkCode}'`
    );
  }

  //macAddress is needed to find whic gateway update
  async updateGateway(
    networkCode: string,
    macAddress: string,
    newMacAddress?: string,
    name?: string,
    description?: string
  ): Promise<GatewayDAO> {
    console.log("start getGatewayByMac");
    const gateway = await this.getGatewayByMac(networkCode, macAddress);
        console.log("end getGatewayByMac");


    if (newMacAddress) {
      throwConflictIfFound(
        await this.repo.find({ where: { macAddress: newMacAddress } }),
        () => true,
        `Gateway with macAddress '${newMacAddress}' already exists`
      );
    }

    gateway.macAddress = newMacAddress || gateway.macAddress;
    gateway.name = name || gateway.name;
    gateway.description = description || gateway.description;

    await this.repo.update(gateway.id, {
      macAddress: gateway.macAddress,
      name: gateway.name,
      description: gateway.description,
    });

    return gateway;
  }

  async deleteGateway(networkCode: string, macAddress: string): Promise<void> {
    const gateway = await this.getGatewayByMac(networkCode, macAddress);
    await this.repo.remove(gateway);
  }
}

