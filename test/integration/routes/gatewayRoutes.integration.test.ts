import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as gatewayController from "@controllers/gatewayController";
import { UserType } from "@models/UserType";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { Gateway } from "@dto/Gateway";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

jest.mock("@services/authService");
jest.mock("@controllers/gatewayController");

describe("GatewayRoutes integration", () => {
  const token = "Bearer faketoken";
  const networkCode = "net123";

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("get all gateways by network", async () => {
    const mockGateways: Gateway[] = [
      { macAddress: "abc", name: "Gateway 1", description: "Desc 1", sensors: [{
        macAddress:"def",description:"desc",name:"name",variable:"var",unit:"unit"
      }] },
      {macAddress:"ghi",name:"gateway 2",description:"desc 2"}
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (gatewayController.getAllGatewaysByNetwork as jest.Mock).mockResolvedValue(mockGateways);

    const response = await request(app)
      .get(`/api/v1/networks/${networkCode}/gateways`)
      .set("Authorization", token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockGateways);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin,
      UserType.Operator,
      UserType.Viewer
    ]);
    expect(gatewayController.getAllGatewaysByNetwork).toHaveBeenCalledWith(networkCode);
  });

  it("get all gateways by network: 401 UnauthorizedError",async()=>{
    (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new UnauthorizedError("Unauthorized: No token provided");
        });
    
        const response = await request(app)
          .get(`/api/v1/networks/${networkCode}/gateways`)
          .set("Authorization", "Bearer invalid");
    
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("get all gateways: 404 NotFoundError if network does not exist", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (gatewayController.getAllGatewaysByNetwork as jest.Mock).mockImplementation(() => {
        throw new NotFoundError("Network not found");
    });

    const response = await request(app)
        .get(`/api/v1/networks/netDoesNotExist/gateways`)
        .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    });

    it("get all gateways: 500 Internal Server Error", async () => {
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getAllGatewaysByNetwork as jest.Mock).mockImplementation(() => {
            throw new Error("Internal Server Error");
        });

        const response = await request(app)
            .get("/api/v1/networks/net123/gateways")
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toMatch(/Internal Server Error/);
        });

    it("get gateway: should return gateway", async () => {
        const gatewayMac = "abc";
        const mockGateway: Gateway = {
        macAddress: gatewayMac,
        name: "Gateway Test",
        description: "desc",
        sensors: [{
                macAddress:"def",description:"desc",name:"name",variable:"var",unit:"unit"
            }]
        };

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGateway as jest.Mock).mockResolvedValue(mockGateway);

        const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGateway);
    });

    it("get gateway: 401 UnauthorizedError",async()=>{
        const gatewayMac = "abc";
        (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new UnauthorizedError("Unauthorized: No token provided");
        });
    
        const response = await request(app)
          .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
          .set("Authorization", "Bearer invalid");
    
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("get gateway: 404 NotFoundError if network does not exist", async () => {
    const gatewayMac = "abc";
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (gatewayController.getGateway as jest.Mock).mockImplementation(() => {
        throw new NotFoundError("Network not found");
    });

    const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    });

    it("get gateway: 404 NotFoundError if gateway does not exist", async () => {
    const gatewayMac = "abc";
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (gatewayController.getGateway as jest.Mock).mockImplementation(() => {
        throw new NotFoundError("Gateway not found");
    });

    const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Gateway not found/);
    });

    it("get gateway: 500 Internal Server Error", async () => {
        const gatewayMac="abc";
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.getGateway as jest.Mock).mockImplementation(() => {
            throw new Error("Internal Server Error");
        });

        const response = await request(app)
            .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toMatch(/Internal Server Error/);
        });

         it("create gateway: should create gateway", async () => {
            (authService.processToken as jest.Mock).mockResolvedValue(undefined);
            (gatewayController.createGateway as jest.Mock).mockResolvedValue(undefined);

            const gatewayBody = {
            macAddress: "abc",
            name: "Gateway Test",
            description: "Some description",
            };

            const response = await request(app)
            .post(`/api/v1/networks/${networkCode}/gateways`)
            .set("Authorization", token)
            .send(gatewayBody);

            expect(response.status).toBe(201);
            expect(gatewayController.createGateway).toHaveBeenCalledWith(networkCode, gatewayBody);
        });

        it("create gateway: 401 UnauthorizedError",async()=>{
            const gatewayBody = {
            macAddress: "abc",
            name: "Gateway Test",
            description: "Some description",
            };
        (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new UnauthorizedError("Unauthorized: No token provided");
        });
    
        const response = await request(app)
          .post(`/api/v1/networks/${networkCode}/gateways`)
          .set("Authorization", "Bearer invalid")
          .send(gatewayBody);

    
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("create gateway: 404 NotFoundError if network does not exist", async () => {
    const gatewayBody = {
            macAddress: "abc",
            name: "Gateway Test",
            description: "Some description",
            }; 
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.createGateway as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Network not found");
    });

    const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways`)
        .set("Authorization", token)
        .send(gatewayBody);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    });

    it("create gateway: 500 Internal Server Error", async () => {
        const gatewayBody = {
            macAddress: "abc",
            name: "Gateway Test",
            description: "Some description",
            };       
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.createGateway as jest.Mock).mockImplementation(() => {
            throw new Error("Internal Server Error");
        });

        const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways`)
        .set("Authorization", token)
        .send(gatewayBody);

        expect(response.status).toBe(500);
        expect(response.body.message).toMatch(/Internal Server Error/);
        });

  it("create all users: 403 InsufficientRightsError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError("Forbidden: Insufficient rights");
      });
  
      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways`)
        .set("Authorization", token);
  
      expect(response.status).toBe(403);
      expect(response.body.message).toMatch(/Insufficient rights/);
    });

    it("create gateway: 409 ConflictError if gatewayMac already exist", async () => {
    const gatewayBody = {
            macAddress: "abc",
            name: "Gateway Test",
            description: "Some description",
            }; 
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.createGateway as jest.Mock).mockImplementation(() => {
            throw new ConflictError("Gateway mac already exist");
    });

    const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways`)
        .set("Authorization", token)
        .send(gatewayBody);

    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/Gateway mac already exist/);
    });

     it("update gateway: should update gateway", async () => {
    const gatewayMac = "abc";
    const updatedGateway: Gateway = {
      macAddress: "def",
      name: "Updated Name",
      description: "Updated Desc",
    };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (gatewayController.updateGateway as jest.Mock).mockResolvedValue(updatedGateway);

    const response = await request(app)
      .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
      .set("Authorization", token)
      .send({
        macAddress: "def",
        name: "Updated Name",
        description: "Updated Desc",
      });

    expect(response.status).toBe(204);
    
  });

   it("update gateway: 401 UnauthorizedError",async()=>{
        const gatewayMac = "abc";
        
        (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new UnauthorizedError("Unauthorized: No token provided");
        });
    
        const response = await request(app)
            .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", token)
            .send({
                macAddress: "def",
                name: "Updated Name",
                description: "Updated Desc",
            });

    
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("update gateway: 404 NotFoundError if network does not exist", async () => {
        const gatewayMac = "abc";
        
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.updateGateway as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Network not found");
    });

    const response = await request(app)
        .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)
        .send({
            macAddress: "def",
            name: "Updated Name",
            description: "Updated Desc",
        });

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    });

      it("update gateway: 404 NotFoundError if gateway does not exist", async () => {
        const gatewayMac = "abc";
        
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.updateGateway as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Gateway not found");
    });

    const response = await request(app)
        .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)
        .send({
            macAddress: "def",
            name: "Updated Name",
            description: "Updated Desc",
        });

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Gateway not found/);
    });

    it("updtare gateway: 500 Internal Server Error", async () => {
        const gatewayMac = "abc";
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.updateGateway as jest.Mock).mockImplementation(() => {
            throw new Error("Internal Server Error");
        });

        const response = await request(app)
        .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)
        .send({
            macAddress: "def",
            name: "Updated Name",
            description: "Updated Desc",
        });

        expect(response.status).toBe(500);
        expect(response.body.message).toMatch(/Internal Server Error/);
        });

  it("update gateway: 403 InsufficientRightsError", async () => {
        const gatewayMac = "abc";
        
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError("Forbidden: Insufficient rights");
      });
  
      const response = await request(app)
        .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)
        .send({
            macAddress: "def",
            name: "Updated Name",
            description: "Updated Desc",
        });
  
      expect(response.status).toBe(403);
      expect(response.body.message).toMatch(/Insufficient rights/);
    });

    it("update gateway: 409 ConflictError if gatewayMac already exist", async () => {
        const gatewayMac = "abc";
        
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.updateGateway as jest.Mock).mockImplementation(() => {
            throw new ConflictError("Gateway mac already exist");
    });

    const response = await request(app)
        .patch(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)
        .send({
            macAddress: "def",
            name: "Updated Name",
            description: "Updated Desc",
        });

    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/Gateway mac already exist/);
    });

     it("delete gateway: should delete gateway", async () => {
        const gatewayMac = "abc";

        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.deleteGateway as jest.Mock).mockResolvedValue(undefined);

        const response = await request(app)
        .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token);

        expect(response.status).toBe(204);
    });

    it("delete gateway: 401 UnauthorizedError",async()=>{
        const gatewayMac = "abc";
        
        (authService.processToken as jest.Mock).mockImplementation(() => {
          throw new UnauthorizedError("Unauthorized: No token provided");
        });
    
        const response = await request(app)
            .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
            .set("Authorization", token);
    
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("delete gateway: 404 NotFoundError if network does not exist", async () => {
        const gatewayMac = "abc";
        
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.deleteGateway as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Network not found");
    });

    const response = await request(app)
        .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
    });

      it("delete gateway: 404 NotFoundError if gateway does not exist", async () => {
        const gatewayMac = "abc";
        
         (authService.processToken as jest.Mock).mockResolvedValue(undefined);
         (gatewayController.deleteGateway as jest.Mock).mockImplementation(() => {
            throw new NotFoundError("Gateway not found");
    });

    const response = await request(app)
        .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token);
        
    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Gateway not found/);
    });

    it("delete gateway: 500 Internal Server Error", async () => {
        const gatewayMac = "abc";
        
        (authService.processToken as jest.Mock).mockResolvedValue(undefined);
        (gatewayController.deleteGateway as jest.Mock).mockImplementation(() => {
            throw new Error("Internal Server Error");
        });

        const response = await request(app)
        .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token);

        expect(response.status).toBe(500);
        expect(response.body.message).toMatch(/Internal Server Error/);
        });

  it("delete gateway: 403 InsufficientRightsError", async () => {
        const gatewayMac = "abc";
        
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError("Forbidden: Insufficient rights");
      });
  
      const response = await request(app)
        .delete(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}`)
        .set("Authorization", token)
        
  
      expect(response.status).toBe(403);
      expect(response.body.message).toMatch(/Insufficient rights/);
    });
    

});