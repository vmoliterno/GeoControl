import AppError from "@models/errors/AppError";
import { Router, Request } from "express";
import { ParamsDictionary } from "express-serve-static-core";
import { authenticateUser } from "@middlewares/authMiddleware";
import {
  getAllSensors,
  createSensor,
  getSensor,
  updateSensor,
  deleteSensor,
} from "@controllers/sensorController";
import { SensorFromJSON } from "@dto/Sensor";
import { UserType } from "@models/UserType";

//per avere i parametri precedenti dell'URL
interface SensorRequestParams extends ParamsDictionary {
  networkCode: string;
  gatewayMac: string;
  sensorMac?: string;
}

const router = Router({ mergeParams: true });

// Get all sensors (Any authenticated user)
router.get(
  "",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req: Request<SensorRequestParams>, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const gatewayMac = req.params.gatewayMac;
      res.status(200).json(await getAllSensors(networkCode, gatewayMac));
    } catch (error) {
      next(error);
    }
  }
);

// Create a new sensor (Admin & Operator)
router.post(
  "",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req: Request<SensorRequestParams>, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const gatewayMac = req.params.gatewayMac;
      await createSensor(networkCode, gatewayMac, SensorFromJSON(req.body));
      res.status(201).send();
    } catch (error) {
      next(error);
    }
  }
);

// Get a specific sensor (Any authenticated user)
router.get(
  "/:sensorMac",
  authenticateUser([UserType.Admin, UserType.Operator, UserType.Viewer]),
  async (req: Request<SensorRequestParams>, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const gatewayMac = req.params.gatewayMac;
      const sensorMac = req.params.sensorMac;
      res.status(200).json(await getSensor(networkCode, gatewayMac, sensorMac));
    } catch (error) {
      next(error);
    }
  }
);

// Update a sensor (Admin & Operator)
router.patch(
  "/:sensorMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req: Request<SensorRequestParams>, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const gatewayMac = req.params.gatewayMac;
      const sensorMac = req.params.sensorMac;
      await updateSensor(
        networkCode,
        gatewayMac,
        sensorMac,
        SensorFromJSON(req.body)
      );
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// Delete a sensor (Admin & Operator)
router.delete(
  "/:sensorMac",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req: Request<SensorRequestParams>, res, next) => {
    try {
      const networkCode = req.params.networkCode;
      const gatewayMac = req.params.gatewayMac;
      const sensorMac = req.params.sensorMac;
      await deleteSensor(networkCode, gatewayMac, sensorMac);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

export default router;
