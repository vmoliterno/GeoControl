import {
  initializeTestDataSource,
  closeTestDataSource,
} from "@test/setup/test-datasource";
import { UserRepository } from "@repositories/UserRepository";
import { UserType } from "@models/UserType";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";

export const TEST_USERS = {
  admin: { username: "admin", password: "adminpass", type: UserType.Admin },
  operator: {
    username: "operator",
    password: "operatorpass",
    type: UserType.Operator,
  },
  viewer: { username: "viewer", password: "viewerpass", type: UserType.Viewer },
};

export async function beforeAllE2e() {
  await initializeTestDataSource();
  const repo = new UserRepository();
  await repo.createUser(
    TEST_USERS.admin.username,
    TEST_USERS.admin.password,
    TEST_USERS.admin.type
  );
  await repo.createUser(
    TEST_USERS.operator.username,
    TEST_USERS.operator.password,
    TEST_USERS.operator.type
  );
  await repo.createUser(
    TEST_USERS.viewer.username,
    TEST_USERS.viewer.password,
    TEST_USERS.viewer.type
  );
}

export async function afterAllE2e() {
  await closeTestDataSource();
}

export const TEST_NETWORKS = {
  network1: {
    code: "NET01",
    name: "Network 1",
    description: "Test Network 1",
    gateways: [
      {
        macAddress: "GAT01",
        name: "Gateway1",
      },
    ],
  },
  network2: {
    code: "NET02",
    name: "Network 2",
    description: "Test Network 2",
  },
};

export async function beforeEachNetworkE2e() {
  await initializeTestDataSource();
  const networkRepo = new NetworkRepository();
  const gatewayRepo = new GatewayRepository();
// creates the users for token's sake
  const repo = new UserRepository();
  await repo.createUser(
    TEST_USERS.admin.username,
    TEST_USERS.admin.password,
    TEST_USERS.admin.type
  );
  await repo.createUser(
    TEST_USERS.operator.username,
    TEST_USERS.operator.password,
    TEST_USERS.operator.type
  );
  await repo.createUser(
    TEST_USERS.viewer.username,
    TEST_USERS.viewer.password,
    TEST_USERS.viewer.type
  );
// creates the networks to be tested
  await networkRepo.createNetwork(
    TEST_NETWORKS.network1.code,
    TEST_NETWORKS.network1.name,
    TEST_NETWORKS.network1.description
  );
  await networkRepo.createNetwork(
    TEST_NETWORKS.network2.code,
    TEST_NETWORKS.network2.name,
    TEST_NETWORKS.network2.description
  );
  await gatewayRepo.createGateway(
    TEST_NETWORKS.network1.code,
    TEST_NETWORKS.network1.gateways[0].macAddress,
    TEST_NETWORKS.network1.gateways[0].name
  );
}

export async function afterEachNetworkE2e() {
  await closeTestDataSource();
}
