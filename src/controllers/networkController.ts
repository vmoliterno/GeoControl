import { Network as NetworkDTO } from "@dto/Network";
import { NetworkRepository } from "@repositories/NetworkRepository";
import {
  mapGatewayDAOToDTO,
  mapNetworkDAOToDTO,
} from "@services/mapperService";

export async function getAllNetworks(): Promise<NetworkDTO[]> {
  const networkRepo = new NetworkRepository();
  return (await networkRepo.getAllNetworks()).map(mapNetworkDAOToDTO);
}

export async function getNetworkByCode(code: string): Promise<NetworkDTO> {
  const networkRepo = new NetworkRepository();
  return mapNetworkDAOToDTO(await networkRepo.getNetworkByCode(code));
}

//Capire come va inserita la lista dei gateways
export async function createNetwork(networkDTO: NetworkDTO): Promise<void> {
  const networkRepo = new NetworkRepository();
  await networkRepo.createNetwork(
    networkDTO.code,
    networkDTO.name,
    networkDTO.description
  );
}

//Controllare correttezza update Network
export async function updateNetwork(
  code: string,
  newCode?: string,
  newName?: string,
  newDescription?: string
): Promise<void> {
  const networkRepo = new NetworkRepository();
  await networkRepo.updateNetwork(code, newCode, newName, newDescription);
}

export async function deleteNetwork(code: string): Promise<void> {
  const networkRepo = new NetworkRepository();
  await networkRepo.deleteNetwork(code);
}
