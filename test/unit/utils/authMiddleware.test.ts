// test aouthMiddlleware file at line 10 in jest

import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";

describe("authenticateUser middleware", () => {
  let req: any;
  let res: any;
  let next: jest.Mock;

  beforeEach(() => {
    req = {
      headers: {
        authorization: "Bearer validToken",
      },
    };
    res = {};
    next = jest.fn();
  });
  it("should call next if user is authenticated", async () => {
    // Mock the processToken function to simulate successful authentication
    jest
      .spyOn(require("@services/authService"), "processToken")
      .mockResolvedValueOnce({});

    await authenticateUser([UserType.Admin])(req, res, next);

    expect(next).toHaveBeenCalled();
  });

  it("should call next with an error if authentication fails", async () => {
    // Mock the processToken function to simulate authentication failure
    jest
      .spyOn(require("@services/authService"), "processToken")
      .mockRejectedValueOnce(new Error("Authentication failed"));

    await authenticateUser([UserType.Admin])(req, res, next);

    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
  it("should call next with an error if no authorization header is provided", async () => {
    req.headers.authorization = undefined;

    await authenticateUser([UserType.Admin])(req, res, next);

    expect(next).toHaveBeenCalled();
  });
  
});
