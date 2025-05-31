import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as networkController from "@controllers/networkController";
import { Network as NetworkDTO } from "@dto/Network";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { UserType } from "@models/UserType";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

jest.mock("@services/authService");
jest.mock("@controllers/networkController");

describe("NetworkRoutes integration", () => {
  const token = "Bearer faketoken";

  afterEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
  });

  //--------------------------------------GET /api/v1/networks--------------------------------------
  it("get all networks: no networks found", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockResolvedValue([]);

    const response = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(networkController.getAllNetworks).toHaveBeenCalled();
  });

  it("get all networks: error", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockImplementation(() => {
      throw new Error("Unexpected Error");
    });

    const response = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", token);

    expect(response.status).toBe(500);
  });

  it("get all networks: success", async () => {
    const mockNetworks: NetworkDTO[] = [
      {
        code: "Net01",
        name: "Network 1",
        description: "Test Network 1",
        gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
      },
      {
        code: "Net02",
        name: "Network 2",
        description: "Test Network 2",
        gateways: [{ macAddress: "Gat02", name: "Gateway 2" }],
      },
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockResolvedValue(
      mockNetworks
    );

    const response = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetworks);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(networkController.getAllNetworks).toHaveBeenCalled();
  });

  it("get all networks: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(networkController.getAllNetworks).not.toHaveBeenCalled();
  });

  //--------------------------------------GET /api/v1/networks/:code--------------------------------------
  it("get network by code: success", async () => {
    const mockNetwork: NetworkDTO = {
      code: "Net01",
      name: "Network 1",
      description: "Test Network 1",
      gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockResolvedValue(
      mockNetwork
    );

    const response = await request(app)
      .get("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetwork);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith("Net01");
  });

  it("get network by code: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network with code Net01 not found");
    });
    const response = await request(app)
      .get("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(response.body.message).toMatch(/Network with code Net01 not found/);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith("Net01");
    expect(networkController.getNetworkByCode).toThrow(NotFoundError);
  });

  it("get network by code: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get("/api/v1/networks/Net01")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(networkController.getNetworkByCode).not.toHaveBeenCalled();
  });

  //--------------------------------------POST /api/v1/networks--------------------------------------
  it("create network: success", async () => {
    const mockNetwork: NetworkDTO = {
      code: "Net01",
      name: "Network 1",
      description: "Test Network 1",
      gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send(mockNetwork);

    expect(response.status).toBe(201);
    expect(response.body).toEqual({});
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(networkController.createNetwork).toHaveBeenCalledWith(mockNetwork);
  });

  it("create network: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", "Bearer invalid")
      .send({ code: "Net01", name: "Network 1" });

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(networkController.createNetwork).not.toHaveBeenCalled();
  });

  it("create network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send({ code: "Net01", name: "Network 1" });

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
    expect(networkController.createNetwork).not.toHaveBeenCalled();
  });

  it("create network: 409 ConflictError", async () => {
    const existingNetwork: NetworkDTO = {
      code: "ExistingCode",
      name: "Existing Network",
      description: "Existing Test Network",
      gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockImplementation(() => {
      throw new ConflictError("Network with code ExistingCode already exists");
    });

    const response = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", token)
      .send(existingNetwork);
    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/already exists/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);

    expect(networkController.createNetwork).toHaveBeenCalledWith(
      existingNetwork
    );
  });
  //--------------------------------------GET /api/v1/networks/:code--------------------------------------
  it("get network by code: success", async () => {
    const mockNetwork: NetworkDTO = {
      code: "Net01",
      name: "Network 1",
      description: "Test Network 1",
      gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockResolvedValue(
      mockNetwork
    );

    const response = await request(app)
      .get("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetwork);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith("Net01");
  });

  it("get network by code: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network with code Net01 not found");
    });
    const response = await request(app)
      .get("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network with code Net01 not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer,
    ]);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith("Net01");
  });

  it("get network by code: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });
    const response = await request(app)
      .get("/api/v1/networks/Net01")
      .set("Authorization", "Bearer invalid");
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(networkController.getNetworkByCode).not.toHaveBeenCalled();
  });

  //--------------------------------------PATCH /api/v1/networks/:code--------------------------------------
  it("update network: success", async () => {
    const mockNetwork: NetworkDTO = {
      code: "Net01",
      name: "Network 1 Updated",
      description: "Updated Test Network 1",
      gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .patch("/api/v1/networks/Net01")
      .set("Authorization", token)
      .send(mockNetwork);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(networkController.updateNetwork).toHaveBeenCalledWith(
      "Net01",
      mockNetwork.code,
      mockNetwork.name,
      mockNetwork.description
    );
  });

  it("update network: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .patch("/api/v1/networks/Net01")
      .set("Authorization", "Bearer invalid")
      .send({ name: "Network 1 Updated" });

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(networkController.updateNetwork).not.toHaveBeenCalled();
  });

  it("update network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .patch("/api/v1/networks/Net01")
      .set("Authorization", token)
      .send({ name: "Network 1 Updated" });

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
    expect(networkController.updateNetwork).not.toHaveBeenCalled();
  });

  it("update network: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network with code Net01 not found");
    });

    const response = await request(app)
      .patch("/api/v1/networks/Net01")
      .set("Authorization", token)
      .send({ name: "Network 1 Updated" });

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network with code Net01 not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(networkController.updateNetwork).toHaveBeenCalledWith(
      "Net01",
      undefined,
      "Network 1 Updated",
      undefined
    );
  });

  it("update network: 409 ConflictError", async () => {
    const existingNetwork: NetworkDTO = {
      code: "ExistingCode",
      name: "Existing Network",
      description: "Existing Test Network",
      gateways: [{ macAddress: "Gat01", name: "Gateway 1" }],
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockImplementation(() => {
      throw new ConflictError("Network with code ExistingCode already exists");
    });
    const response = await request(app)
      .patch("/api/v1/networks/ExistingCode")
      .set("Authorization", token)
      .send(existingNetwork);
    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/already exists/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(networkController.updateNetwork).toHaveBeenCalledWith(
      "ExistingCode",
      existingNetwork.code,
      existingNetwork.name,
      existingNetwork.description
    );
  });

  //--------------------------------------DELETE /api/v1/networks/:code--------------------------------------
  it("delete network: success", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .delete("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(204);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(networkController.deleteNetwork).toHaveBeenCalledWith("Net01");
  });

  it("delete network: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .delete("/api/v1/networks/Net01")
      .set("Authorization", "Bearer invalid");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
    expect(networkController.deleteNetwork).not.toHaveBeenCalled();
  });

  it("delete network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .delete("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
    expect(networkController.deleteNetwork).not.toHaveBeenCalled();
  });

  it("delete network: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("Network with code Net01 not found");
    });

    const response = await request(app)
      .delete("/api/v1/networks/Net01")
      .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network with code Net01 not found/);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
    ]);
    expect(networkController.deleteNetwork).toHaveBeenCalledWith("Net01");
  });
});
