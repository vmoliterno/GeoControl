import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as userController from "@controllers/userController";
import { UserType } from "@models/UserType";
import { User as UserDTO } from "@dto/User";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { ConflictError } from "@models/errors/ConflictError";

jest.mock("@services/authService");
jest.mock("@controllers/userController");

describe("UserRoutes integration", () => {
  const token = "Bearer faketoken";
  
  afterEach(() => {
    jest.clearAllMocks();
  });
  
  it("get all users", async () => {
    const mockUsers: UserDTO[] = [
      { username: "admin", type: UserType.Admin },
      { username: "viewer", type: UserType.Viewer }
    ];
    
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.getAllUsers as jest.Mock).mockResolvedValue(mockUsers);
    
    const response = await request(app)
    .get("/api/v1/users")
    .set("Authorization", token);
    
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockUsers);
    expect(authService.processToken).toHaveBeenCalledWith(token, [
      UserType.Admin
    ]);
    expect(userController.getAllUsers).toHaveBeenCalled();
  });
  
  it("get all users: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });
    
    const response = await request(app)
    .get("/api/v1/users")
    .set("Authorization", "Bearer invalid");
    
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });
  
  it("get all users: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });
    
    const response = await request(app)
    .get("/api/v1/users")
    .set("Authorization", token);
    
    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });
  
  it("create user", async () => {
    
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.createUser as jest.Mock).mockResolvedValue(undefined);
    
    const requestBody: UserDTO =
      {
        username: "s0123465",
        password: "FR90!5g@+ni",
        type: "admin"
      };
    
    const response = await request(app)
    .post("/api/v1/users")
    .set("Authorization", token)
    .send(requestBody);
    
    expect(response.status).toBe(201);
    expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin]);
    expect(userController.createUser).toHaveBeenCalledWith(requestBody);
  });

  it("create user: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const requestBody: UserDTO =
      {
        username: "s0123465",
        password: "FR90!5g@+ni",
        type: "admin"
      };
    
    const response = await request(app)
    .post("/api/v1/users")
    .set("Authorization", "Bearer invalid")
    .send(requestBody);
    
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it("create user: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const requestBody: UserDTO =
      {
        username: "s0123465",
        password: "FR90!5g@+ni",
        type: "viewer"
      };
    
    const response = await request(app)
    .post("/api/v1/users")
    .set("Authorization", token)
    .send(requestBody);
    
    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Insufficient rights/);
  });

  it("create user: 409 username already in use", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (userController.createUser as jest.Mock).mockImplementation(() => {
        throw new ConflictError("Username already in use");
    });

    const requestBody: UserDTO =
      {
        username: "s0123465",
        password: "FR90!5g@+ni",
        type: "admin"
      };
    
    const response = await request(app)
    .post("/api/v1/users")
    .set("Authorization", token)
    .send(requestBody);
    
    expect(response.status).toBe(409);
    expect(response.body.message).toMatch(/Username already in use/);
  });
});
