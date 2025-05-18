import { Gateway as GatewayDTO } from "@dto/Gateway";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { mapGatewayDAOToDTO } from "@services/mapperService";
import { NotFound } from "express-openapi-validator/dist/openapi.validator";

/**
 * Retrieves all gateways associated with a given network code.
 * Checks if the network exists and validates input before proceeding.
 * @param networkCode
 * @returns Promise<GatewayDTO[]> - A promise that resolves to an array of GatewayDTO objects.
 */
export async function getAllGatewaysByNetwork(
  networkCode: string
): Promise<GatewayDTO[]> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  if (!network) {
    throw new Error(`Network with code '${networkCode}' not found`);
  }
  const gatewayRepo = new GatewayRepository();
  return (await gatewayRepo.getAllGatewaysByNetwork(networkCode)).map(
    mapGatewayDAOToDTO
  );
}
/**
 * Retrieves a specific gateway by its MAC address.
 * Checks if the network exists and the gateway is in it
 * Validates input before proceeding.
 * @param gatewayMac
 * @returns Promise<GatewayDTO> - A promise that resolves to a GatewayDTO object.
 */
export async function getGateway(
  networkCode: string,
  gatewayMac: string
): Promise<GatewayDTO> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  if (!network) {
    throw new Error(`Network with code '${networkCode}' not found`);
  }
  const gatewayRepo = new GatewayRepository();
  const gateway = await gatewayRepo.getGatewayByMac(networkCode, gatewayMac);
  return mapGatewayDAOToDTO(gateway);
}

/**
 * Creates a new gateway associated with a given network code.
 * Checks if the network exists and validates input before proceeding.
 * @param networkCode
 * @param gatewayDto
 * @returns Promise<GatewayDTO> - A promise that resolves to the created GatewayDTO object.
 */
export async function createGateway(
  networkCode: string,
  gatewayDto: GatewayDTO
): Promise<GatewayDTO> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  if (!network) {
    throw new Error(`Network with code '${networkCode}' not found`);
  }
  const gatewayRepo = new GatewayRepository();
  const gateway = await gatewayRepo.createGateway(
    networkCode,
    gatewayDto.macAddress,
    gatewayDto.name,
    gatewayDto.description
  );
  return mapGatewayDAOToDTO(gateway);
}

/**
 * Updates an existing gateway by its MAC address.
 * Checks if the network exists and validates input before proceeding.
 * @param gatewayMac - The MAC address of the gateway to update.
 * @param newGatewayMAC - The new MAC address for the gateway.
 * @param gatewayDto - The updated gateway data transfer object.
 * @returns Promise<GatewayDTO> - A promise that resolves to the updated GatewayDTO object.
 */
export async function updateGateway(
  networkCode: string,
  gatewayMac: string,
  newGatewayMAC: string,
  gatewayDto: GatewayDTO
): Promise<GatewayDTO> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  if (!network) { 
    throw new Error(`Network with code '${networkCode}' not found`);
  }
  const gatewayRepo = new GatewayRepository();
  const gateway = await gatewayRepo.updateGateway(
    networkCode,
    gatewayMac,
    newGatewayMAC,
    gatewayDto.name,
    gatewayDto.description
  );
  return mapGatewayDAOToDTO(gateway);
}

/**
 * Deletes a gateway by its MAC address.
 * Checks if the network exists and validates input before proceeding.
 * @param gatewayMac - The MAC address of the gateway to delete.
 * @returns Promise<void> - A promise that resolves when the gateway is deleted.
 */
export async function deleteGateway(
  networkCode: string,
  gatewayMac: string
): Promise<void> {
  // TODO: Add validation for networkCode and gateway
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  if (!network) {
    throw new Error(`Network with code '${networkCode}' not found`);
  }
  // TODO: add parameters validation in gatewayDto
  const gatewayRepo = new GatewayRepository();
  await gatewayRepo.deleteGateway(networkCode, gatewayMac);
}