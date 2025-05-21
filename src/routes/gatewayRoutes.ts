import AppError from "@models/errors/AppError";
import { UserType } from "@models/UserType";
import { Router } from "express";
import { authenticateUser } from "@middlewares/authMiddleware";
import { GatewayFromJSON } from "@dto/Gateway";

import * as gw from "@controllers/gatewayController";
const router = Router({ mergeParams: true });

// Get all gateways (Any authenticated user)
router.get(
  "",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req, res, next) => {
    try {
      console.log(
        "-----------------------------------",
        req.params.networkCode
      );
      res
        .status(200)
        .json(await gw.getAllGatewaysByNetwork(req.params.networkCode));
    } catch (error) {
      next(error);
    }
  }
);

// Create a new gateway (Admin & Operator)
router.post(
  "",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      res
        .status(201)
        .json(
          await gw.createGateway(
            req.params.networkCode,
            GatewayFromJSON(req.body)
          )
        );
    } catch (error) {
      next(error);
    }
  }
);

// Get a specific gateway (Any authenticated user)
router.get(
  "/:gatewayMac",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req, res, next) => {
    try {
      res.status(200).json(await gw.getGateway(req.params.networkCode, req.params.gatewayMac));
    } catch (error) {
      next(error);
    }
  }
);

// Update a gateway (Admin & Operator)
router.patch(
  "/:gatewayMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      res
        .status(200)
        .json(
          await gw.updateGateway(
            req.params.networkCode,
            req.params.gatewayMac,
            req.body.macAddress,
            GatewayFromJSON(req.body)
          )
        );
    } catch (error) {
      next(error);
    }
  }
);

// Delete a gateway (Admin & Operator)
router.delete(
  "/:gatewayMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    try {
      await gw.deleteGateway(req.params.networkCode, req.params.gatewayMac);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
