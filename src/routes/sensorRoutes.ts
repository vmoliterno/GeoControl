import AppError from "@models/errors/AppError";
import { Router, Request } from "express";
import { ParamsDictionary } from "express-serve-static-core";
import { authenticateUser } from "@middlewares/authMiddleware";
import {
  getAllSensors,
  createSensor,
  getSensor,
  updateSensor,
  deleteSensor
} from "@controllers/sensorController";
import { SensorFromJSON } from "@dto/Sensor";
import { UserType } from "@models/UserType";

//per avere i parametri precedenti dell'URL
interface SensorRequestParams extends ParamsDictionary{
    networkCode: string;
    gatewayMac: string;
    sensorMac?: string;
}

const router = Router({ mergeParams: true });

// Get all sensors (Any authenticated user)
router.get("", async (req: Request<SensorRequestParams>, res, next) => {
  try {
    const gatewayMac = req.params.gatewayMac;
    res.status(200).json(await getAllSensors(gatewayMac));
  } catch(error) {
    next(error);
  }
});

// Create a new sensor (Admin & Operator)
router.post("", authenticateUser([UserType.Admin,UserType.Operator]), 
async (req: Request<SensorRequestParams>, res, next) => {
  try {
    const gatewayMac = req.params.gatewayMac;
    await createSensor(gatewayMac, SensorFromJSON(req.body));
    res.status(201).send();
  } catch(error) {
    next(error);
  }
});

// Get a specific sensor (Any authenticated user)
router.get("/:sensorMac", async (req, res, next) => {
  try {
    res.status(200).json(await getSensor(req.params.sensorMac));
  } catch(error) {
    next(error);
  }
});

// Update a sensor (Admin & Operator)
router.patch("/:sensorMac", authenticateUser([UserType.Admin,UserType.Operator]),
async (req, res, next) => {
  try {
    await updateSensor(req.params.sensorMac, SensorFromJSON(req.body));
    res.status(204).send();
  } catch(error) {
    next(error);
  }  
});

// Delete a sensor (Admin & Operator)
router.delete("/:sensorMac", authenticateUser([UserType.Admin,UserType.Operator]),
async (req, res, next) => {
  try {
    await deleteSensor(req.params.sensorMac);
    res.status(204).send();
  } catch(error) {
    next(error);
  }
});

export default router;
