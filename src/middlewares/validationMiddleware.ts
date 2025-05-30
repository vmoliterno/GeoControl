const OpenApiValidator = require("express-openapi-validator");
const path = require("path");

export const dataValidator = OpenApiValidator.middleware({
    apiSpec: path.join(__dirname, "../../doc/swagger_v1.yaml"),
    validateRequests: true,
    validateResponses: false,
  });

export const mac_codeValidator = (req, res, next) => {
  if (!req.body || typeof req.body !== 'object') {
    next();
  }
  if (req.body.macAddress) {
    req.body.macAddress = req.body.macAddress.trim();
    if (!req.body.macAddress) {
      return res.status(400).json({ error: "MAC address is required" });
    }
  }
  if (req.body.code) {
    req.body.code = req.body.code.trim();
    if (!req.body.code) {
      return res.status(400).json({ error: "Network code is required" });
    }
  }
  next();
};