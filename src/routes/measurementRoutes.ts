import { CONFIG } from "@config";
import { getMeasurementsByNetworkCode, getMeasurementsBySensorMac, getOutliersByNetworkCode,
   getOutliersBySensorMac, getStatsByNetworkCode, getStatsBySensorMac,
    storeMeasurement } from "@controllers/measurementController";
import { authenticateUser } from "@middlewares/authMiddleware";
import AppError from "@models/errors/AppError";
import { UserType } from "@models/UserType";
import { Router } from "express";


const router = Router();

// Store a measurement for a sensor (Admin & Operator)
router.post(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  authenticateUser([UserType.Admin, UserType.Operator]),
  async (req, res, next) => {
    //throw new AppError("Method not implemented", 500);
    try{
      const input = req.body;
      for(const entry of input){
      await storeMeasurement(req.params.networkCode,req.params.gatewayMac,req.params.sensorMac,
         entry.value as number,entry.createdAt as string);
      }
      res.status(201).send();
    }
    catch (error) {
      next(error);
    }
  }
);

// Retrieve measurements for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/measurements",
  authenticateUser([UserType.Admin, UserType.Operator,UserType.Viewer]),
  async (req, res, next) => {
    //throw new AppError("Method not implemented", 500);
    try{
      res.status(200).json(
        await getMeasurementsBySensorMac(req.params.networkCode,req.params.gatewayMac,req.params.sensorMac, 
          req.query.startDate as string,req.query.endDate as string)
        );
    }
    catch (error) {
      next(error);
    }
  }
);

// Retrieve statistics for a specific sensor
router.get(CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/stats",
  authenticateUser([UserType.Admin, UserType.Operator,UserType.Viewer]),
   async (req, res, next) => {
  //throw new AppError("Method not implemented", 500);
  try{
    res.status(200).json(
      await getStatsBySensorMac(req.params.networkCode,req.params.gatewayMac,req.params.sensorMac,
         req.query.startDate as string,req.query.endDate as string)
      );
  }
  catch (error) {
    next(error);
  }
});

// Retrieve only outliers for a specific sensor
router.get(
  CONFIG.ROUTES.V1_SENSORS + "/:sensorMac/outliers",
  authenticateUser([UserType.Admin, UserType.Operator,UserType.Viewer]),
  async (req, res, next) => {
    //throw new AppError("Method not implemented", 500);
    try{
      res.status(200).json(
        await getOutliersBySensorMac(req.params.networkCode,req.params.gatewayMac,req.params.sensorMac,
           req.query.startDate as string,req.query.endDate as string)
        );
    }
    catch (error) {
      next(error);
    }
  }
);

// Retrieve measurements for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/measurements",
  authenticateUser([UserType.Admin, UserType.Operator,UserType.Viewer]),
  async(req, res, next) => {
    //throw new AppError("Method not implemented", 500);
    try{
      res.status(200).json(
        await getMeasurementsByNetworkCode(req.params.networkCode, req.query.startDate as string,
           req.query.endDate as string,req.query.sensorMacs as string[])
        );
    }
    catch (error) {
      next(error);
    }
  }
);

// Retrieve statistics for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/stats",
  authenticateUser([UserType.Admin, UserType.Operator,UserType.Viewer]),
  async (req, res, next) => {
    //throw new AppError("Method not implemented", 500);
    try{
      res.status(200).json(
        await getStatsByNetworkCode(req.params.networkCode, req.query.startDate as string,
           req.query.endDate as string,req.query.sensorMacs as string[])
        );
    }
    catch (error) {
      next(error);
    }
  }
);

// Retrieve only outliers for a set of sensors of a specific network
router.get(
  CONFIG.ROUTES.V1_NETWORKS + "/:networkCode/outliers",
  authenticateUser([UserType.Admin, UserType.Operator,UserType.Viewer]),
  async (req, res, next) => {
    //throw new AppError("Method not implemented", 500);
    try{
      res.status(200).json(
        await getOutliersByNetworkCode(req.params.networkCode, req.query.startDate as string,
           req.query.endDate as string,req.query.sensorMacs as string[])
        );
    }
    catch (error) {
      next(error);
    }
  }
);

export default router;
