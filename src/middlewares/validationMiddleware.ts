const OpenApiValidator = require("express-openapi-validator");

export const dataValidator = OpenApiValidator.middleware({
    apiSpec: "../../doc/swagger_v1.yaml",
    validateRequests: true,
    validateResponses: true,
  });


  