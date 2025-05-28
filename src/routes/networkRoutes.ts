import { createNetwork, deleteNetwork, getAllNetworks, getNetworkByCode, updateNetwork } from "@controllers/networkController";
import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import { NetworkFromJSON } from "@models/dto/Network";
import AppError from "@models/errors/AppError";
import { Router } from "express";

const router = Router();

// Get all networks (Any authenticated user)
router.get("", authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]), async (req, res, next) => {
  try {
    res.status(200).json(await getAllNetworks());
  } catch (error) {
    next(error)
  }
});
/*
router.get("", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});
*/
// Create a new network (Admin & Operator)
router.post("", authenticateUser([UserType.Admin,  UserType.Operator]), async (req, res, next) => {
  try {
    await createNetwork(NetworkFromJSON(req.body));
    res.status(201).send();
  } catch (error) {
    next(error);
  }
});
/*
router.post("", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});
*/
// Get a specific network (Any authenticated user)
router.get(
  "/:networkCode",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req, res, next) => {
    try {
      res.status(200).json(await getNetworkByCode(req.params.networkCode));
    } catch (error) {
      next(error);
    }
  }
);
/*
router.get("/:networkCode", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});
*/
// Update a network (Admin & Operator)
router.patch(
  "/:networkCode",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      res.status(204).json(await updateNetwork(req.params.networkCode, req.body.code, req.body.name, req.body.description));
    } catch (error) {
      next(error);
    }
  }
);
/*
router.patch("/:networkCode", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});
*/
// Delete a network (Admin & Operator)
router.delete(
  "/:networkCode",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await deleteNetwork(req.params.networkCode);
      res.status(204).send();
    } catch (error) {
      next(error);
    }

  }
);
/*
router.delete("/:networkCode", (req, res, next) => {
  throw new AppError("Method not implemented", 500);
});
*/
export default router;
