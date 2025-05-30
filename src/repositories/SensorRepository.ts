import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { SensorDAO } from "@models/dao/SensorDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";
import { GatewayDAO } from "@models/dao/GatewayDAO";

export class SensorRepository {
  private repo: Repository<SensorDAO>;
  private gatewayRepo: Repository<GatewayDAO>;

  constructor() {
    this.repo = AppDataSource.getRepository(SensorDAO);
    this.gatewayRepo = AppDataSource.getRepository(GatewayDAO);
  }

  async getAllSensorsByGateway(gatewayMac: string): Promise<SensorDAO[]> {
    return this.repo.find({
      relations: {
        gateway: true,
      },
      where: {
        gateway: {
          macAddress: gatewayMac,
        },
      },
    });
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
    throwConflictIfFound(
      await this.gatewayRepo.find({ where: { macAddress } }),
      () => true,
      `Gateway with macAddress '${macAddress}' already exists`
    );

    const gateway = findOrThrowNotFound(
      await this.gatewayRepo.find({ where: { macAddress: gatewayMac } }),
      () => true,
      `Gateway with macAddress '${gatewayMac}' not found`
    );

    const sensor = new SensorDAO();

    sensor.macAddress = macAddress;
    sensor.gateway = gateway;
    sensor.name = name || undefined;
    sensor.description = description || undefined;
    sensor.variable = variable || undefined;
    sensor.unit = unit || undefined;

    return await this.repo.save(sensor);
  }

  async getSensorByMac(
    gatewayMac: string,
    macAddress: string
  ): Promise<SensorDAO> {
    return findOrThrowNotFound(
      await this.repo.find({
        relations: {
          gateway: true,
        },
        where: {
          macAddress,
          gateway: {
            macAddress: gatewayMac,
          },
        },
      }),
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

    if (newMacAddress && newMacAddress !== sensor.macAddress) {
      // does not use the given getSensorByMac method because it would look only in the given gateway
      // and we want to check if the new macAddress is already used in any gateway
      throwConflictIfFound(
        await this.repo.find({ where: { macAddress: newMacAddress } }),
        () => true,
        `Sensor with macAddress '${newMacAddress}' already exists`
      );

      throwConflictIfFound(
        await this.gatewayRepo.find({ where: { macAddress: newMacAddress } }),
        () => true,
        `Gateway with macAddress '${newMacAddress}' already exists`
      );
    }

    await this.repo.update(sensor.id, {
      macAddress: newMacAddress || sensor.macAddress,
      name: name || sensor.name,
      description: description || sensor.description,
      variable: variable || sensor.variable,
      unit: unit || sensor.unit,
    });
    console.log("-----------------------------------------------------------updated");
  }

  async deleteSensor(gatewayMac: string, macAddress: string): Promise<void> {
    await this.repo.remove(await this.getSensorByMac(gatewayMac, macAddress));
  }
}
