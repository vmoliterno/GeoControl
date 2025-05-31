// test the validation miiddleware in full coverage with jest
import { dataValidator, mac_codeValidator } from "@middlewares/validationMiddleware";
import { Request, Response, NextFunction } from "express";
import { jest } from "@jest/globals"; 

describe("validationMiddleware", () => {
  let req: Request;
  let res: Response;
  let next: NextFunction;

  beforeEach(() => {
    req = {} as Request;
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
    next = jest.fn();
  });

  it("should call next if request body is valid", async () => {
    req.body = { macAddress: "00:11:22:33:44:55", code: "12345" };
    
    await mac_codeValidator(req, res, next);
    
    expect(next).toHaveBeenCalled();
  });

  it("should return 400 if macAddress is missing", async () => {
    req.body = { code: "12345", macAddress: "   " };
    
    await mac_codeValidator(req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "MAC address is required" });
  });

  it("should return 400 if code is missing", async () => {
    req.body = { macAddress: "00:11:22:33:44:55", code: "    " };
    
    await mac_codeValidator(req, res, next);
    
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "Network code is required" });
  });

  it("should trim macAddress and code before validation", async () => {
    req.body = { macAddress: "   00:11:22:33:44:55   ", code: "   12345   " };
    
    await mac_codeValidator(req, res, next);
    
    expect(req.body.macAddress).toBe("00:11:22:33:44:55");
    expect(req.body.code).toBe("12345");
    expect(next).toHaveBeenCalled();
  });
  it("should skip when body is not present", async () => {
    req.body = "undefined";
    
    await mac_codeValidator(req, res, next);
    
    expect(next).toHaveBeenCalled();
  });
});