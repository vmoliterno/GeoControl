const OpenApiValidator = require("express-openapi-validator");
const path = require("path");

export const dataValidator = OpenApiValidator.middleware({
    apiSpec: path.join(__dirname, "../../doc/swagger_v1.yaml"),
    validateRequests: true,
    validateResponses: false,
  });


  