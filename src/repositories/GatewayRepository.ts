import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";
import { SensorDAO } from "@models/dao/SensorDAO";

/**
 * Repository for managing gateways in the database.
 * Provides methods to create, retrieve, update, and delete gateways,
 */
export class GatewayRepository {
  private repo: Repository<GatewayDAO>;
  private networkRepo: Repository<NetworkDAO>;
  private sensorRepo: Repository<SensorDAO>;

  constructor() {
    this.repo = AppDataSource.getRepository(GatewayDAO);
    this.networkRepo = AppDataSource.getRepository(NetworkDAO);
    this.sensorRepo = AppDataSource.getRepository(SensorDAO);
  }

  /**
   * Retrieves all gateways associated with a specific network
   * @param networkCode
   * @returns Promise<GatewayDAO[]>
   */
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

  /**
   * Creates a new gateway in the specified network.
   * @param networkCode - The code of the network to which the gateway belongs.
   * @param macAddress - The MAC address of the gateway.
   * @param name - Optional name for the gateway.
   * @param description - Optional description for the gateway.
   * @returns Promise<GatewayDAO> - The created GatewayDAO object.
   * @throws {ConflictError} - If a gateway with the same MAC address already exists.
   * @throws {NotFoundError} - If the network with the specified code does not exist.
   */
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

    throwConflictIfFound(
      await this.sensorRepo.find({ where: { macAddress } }),
      () => true,
      `Sensor with macAddress '${macAddress}' already exists`
    );

    const gateway = new GatewayDAO();
    gateway.macAddress = macAddress;
    gateway.network = network;
    gateway.name = name || undefined;
    gateway.description = description || undefined;
    return this.repo.save(gateway);
  }

  /**
   * Retrieves a gateway by its MAC address within a specific network.
   * @param networkCode - The code of the network to which the gateway belongs.
   * @param macAddress - The MAC address of the gateway.
   * @returns Promise<GatewayDAO> - The GatewayDAO object if found.
   * @throws {NotFoundError} - If the gateway with the specified MAC address is not found in the network.
   */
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

  /**
   * Updates an existing gateway by its MAC address within a specific network.
   * @param networkCode - The code of the network to which the gateway belongs.
   * @param macAddress - The current MAC address of the gateway.
   * @param newMacAddress - Optional new MAC address for the gateway.
   * @param name - Optional new name for the gateway.
   * @param description - Optional new description for the gateway.
   * @returns Promise<GatewayDAO> - The updated GatewayDAO object.
   * @throws {ConflictError} - If a gateway with the new MAC address already exists.
   * @throws {NotFoundError} - If the gateway with the specified MAC address is not found in the network.
   */
  async updateGateway(
    networkCode: string,
    macAddress: string,
    newMacAddress?: string,
    name?: string,
    description?: string
  ): Promise<GatewayDAO> {
    const gateway = await this.getGatewayByMac(networkCode, macAddress);

    if (newMacAddress && newMacAddress !== gateway.macAddress) {
      // does not use the given getGatewayByMac method because it would look only in the given network
      // and we want to check if the new macAddress is already used in any network
      throwConflictIfFound(
        await this.repo.find({ where: { macAddress: newMacAddress } }),
        () => true,
        `Gateway with macAddress '${newMacAddress}' already exists`
      );
      throwConflictIfFound(
      await this.sensorRepo.find({ where: { macAddress: newMacAddress } }),
      () => true,
      `Sensor with macAddress '${newMacAddress}' already exists`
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

  /**
   * Deletes a gateway by its MAC address within a specific network.
   * @param networkCode - The code of the network to which the gateway belongs.
   * @param macAddress - The MAC address of the gateway to be deleted.
   * @returns Promise<void> - A promise that resolves when the gateway is deleted.
   * @throws {NotFoundError} - If the gateway with the specified MAC address is not found in the network.
   */
  async deleteGateway(networkCode: string, macAddress: string): Promise<void> {
    const gateway = await this.getGatewayByMac(networkCode, macAddress);
    await this.repo.remove(gateway);
  }
}
