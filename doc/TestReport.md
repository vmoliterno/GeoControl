# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
- [Coverage](#coverage)
  - [Coverage of FR](#coverage-of-fr)
  - [Coverage white box](#coverage-white-box)

# Dependency graph

     <report the here the dependency graph of EzElectronics>

# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence

    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)>

    <Some steps may  correspond to unit testing (ex step1 in ex above)>

    <One step will  correspond to API testing, or testing unit route.js>

# Tests

<in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)> <split the table if needed>

|         Test case name         |      Object(s) tested      |      Test level     |    Technique used    |
| :----------------------------: | :------------------------: | :-----------------: | :------------------: |
|         Create Network         |       Network Repository      |      Unit test      |                      |
|        Get All Networks        |       Network Repository      |      Unit test      |                      |
|       Get Network By Code      |       Network Repository      |      Unit test      |                      |
|         Update Network         |       Network Repository      |      Unit test      |                      |
|         Delete Network         |       Network Repository      |      Unit test      |                      |
|         Create Gateway         |       Gateway Repository      |      Unit test      |                      |
|  Get All Gateways By Network   |       Gateway Repository      |      Unit test      |                      |
|       Get Gateway By Mac       |       Gateway Repository      |      Unit test      |                      |
|         Update Gateway         |       Gateway Repository      |      Unit test      |                      |
|         Delete Gateway         |       Gateway Repository      |      Unit test      |                      |
|         Create Sensor          |       Sensor  Repository      |      Unit test      |                      |
|   Get All Sensors By Gateway   |       Sensor  Repository      |      Unit test      |                      |
|        Get Sensor By Mac       |       Sensor  Repository      |      Unit test      |                      |
|         Update Sensor          |       Sensor  Repository      |      Unit test      |                      |
|         Delete Sensor          |       Sensor  Repository      |      Unit test      |                      |
|       Store Measurement        |     Measurement Repository    |      Unit test      |                      |
| Get  Measurements Of A Network |     Measurement Repository    |      Unit test      |                      |
|    Get Outliers By Network     |     Measurement Repository    |      Unit test      |                      |
|   Get Measurements By Sensor   |     Measurement Repository    |      Unit test      |                      |
|     Get Outliers By Sensor     |     Measurement Repository    |      Unit test      |                      |
|          Create User           |         User Repository       |      Unit test      |                      |
|       Find User By Name        |         User Repository       |      Unit test      |                      |
|          Delete User           |         User Repository       |      Unit test      |                      |
|       Create NetworkDTO        |         Network Service       |      Unit test      |                      |
|     Map Network DTO to DAO     |         Network Service       |      Unit test      |                      |
|       Create GatewayDTO        |         Gateway Service       |      Unit test      |                      |
|     Map Gateway DTO to DAO     |         Gateway Service       |      Unit test      |                      |
|       Create SensorDTO         |         Sensor  Service       |      Unit test      |                      |
|     Map Sensor DTO to DAO      |         Sensor  Service       |      Unit test      |                      |
|     Create MeasurementDTO      |      Measurement  Service     |      Unit test      |                      |
|   Map Measurement DTO to DAO   |      Measurement  Service     |      Unit test      |                      |
|         Create Network         |       Network  Controller     |  Integration test   |                      |
|        Get All Networks        |       Network  Controller     |  Integration test   |                      |
|       Get Network By Code      |       Network  Controller     |  Integration test   |                      |
|         Update Network         |       Network  Controller     |  Integration test   |                      |
|         Delete Network         |       Network  Controller     |  Integration test   |                      |
|         Create Gateway         |       Gateway  Controller     |  Integration test   |                      |
|   Get All Gateways By Network  |       Gateway  Controller     |  Integration test   |                      |
|       Get Gateway By Mac       |       Gateway  Controller     |  Integration test   |                      |
|         Update Gateway         |       Gateway  Controller     |  Integration test   |                      |
|         Delete Gateway         |       Gateway  Controller     |  Integration test   |                      |
|         Create Sensor          |       Sensor   Controller     |  Integration test   |                      |
|   Get All Sensor By Gateway    |       Sensor   Controller     |  Integration test   |                      |
|       Get Sensor By Mac        |       Sensor   Controller     |  Integration test   |                      |
|         Update Sensor          |       Sensor   Controller     |  Integration test   |                      |
|         Delete Sensor          |       Sensor   Controller     |  Integration test   |                      |
|       Store Measurement        |   Measaurement Controller     |  Integration test   |                      |
| Get  Measurements Of A Network |   Measaurement Controller     |  Integration test   |                      |
|    Get Outliers By Network     |   Measaurement Controller     |  Integration test   |                      |
|   Get Measurements By Sensor   |   Measaurement Controller     |  Integration test   |                      |
|     Get Outliers By Sensor     |   Measaurement Controller     |  Integration test   |                      |
|      Get Stats By Network      |   Measaurement Controller     |  Integration test   |                      |
|      Get Stats By Sensor       |   Measaurement Controller     |  Integration test   |                      |
|           Check Path           |   Measaurement Controller     |  Integration test   |                      |
|          Create User           |       User     Controller     |  Integration test   |                      |
|         Get All Users          |       User     Controller     |  Integration test   |                      |
|            Get User            |       User     Controller     |  Integration test   |                      |
|          Delete User           |       User     Controller     |  Integration test   |                      |
|         Create Network         |         Network  Route        |  Integration test   |                      |
|        Get All Networks        |         Network  Route        |  Integration test   |                      |
|       Get Network By Code      |         Network  Route        |  Integration test   |                      |
|         Update Network         |         Network  Route        |  Integration test   |                      |
|         Delete Network         |         Network  Route        |  Integration test   |                      |
|         Create Gateway         |         Gateway  Route        |  Integration test   |                      |
|   Get All Gateways By Network  |         Gateway  Route        |  Integration test   |                      |
|       Get Gateway By Mac       |         Gateway  Route        |  Integration test   |                      |
|         Update Gateway         |         Gateway  Route        |  Integration test   |                      |
|         Delete Gateway         |         Gateway  Route        |  Integration test   |                      |
|         Create Sensor          |         Sensor   Route        |  Integration test   |                      |
|   Get All Sensor By Gateway    |         Sensor   Route        |  Integration test   |                      |
|       Get Sensor By Mac        |         Sensor   Route        |  Integration test   |                      |
|         Update Sensor          |         Sensor   Route        |  Integration test   |                      |
|         Delete Sensor          |         Sensor   Route        |  Integration test   |                      |
/////////////////////|       Store Measurement        |     Measaurement Route        |  Integration test   |                      |
| Get  Measurements Of A Network |     Measaurement Route        |  Integration test   |                      |
|    Get Outliers By Network     |     Measaurement Route        |  Integration test   |                      |
|   Get Measurements By Sensor   |     Measaurement Route        |  Integration test   |                      |
|     Get Outliers By Sensor     |     Measaurement Route        |  Integration test   |                      |
|      Get Stats By Network      |     Measaurement Route        |  Integration test   |                      |
|      Get Stats By Sensor       |     Measaurement Route        |  Integration test   |                      |
|          Create User           |         User     Route        |  Integration test   |                      |
|         Get All Users          |         User     Route        |  Integration test   |                      |
|            Get User            |         User     Route        |  Integration test   |                      |
|          Delete User           |         User     Route        |  Integration test   |                      |
|         Create Network         |           Network e2e         |  Integration test   |                      |
|        Get All Networks        |           Network e2e         |  Integration test   |                      |
|       Get Network By Code      |           Network e2e         |  Integration test   |                      |
|         Update Network         |           Network e2e         |  Integration test   |                      |
|         Delete Network         |           Network e2e         |  Integration test   |                      |
|         Create Gateway         |           Gateway e2e         |  Integration test   |                      |
|   Get All Gateways By Network  |           Gateway e2e         |  Integration test   |                      |
|       Get Gateway By Mac       |           Gateway e2e         |  Integration test   |                      |
|         Update Gateway         |           Gateway e2e         |  Integration test   |                      |
|         Delete Gateway         |           Gateway e2e         |  Integration test   |                      |
|         Create Sensor          |           Sensor  e2e         |  Integration test   |                      |
|   Get All Sensor By Gateway    |           Sensor  e2e         |  Integration test   |                      |
|       Get Sensor By Mac        |           Sensor  e2e         |  Integration test   |                      |
|         Update Sensor          |           Sensor  e2e         |  Integration test   |                      |
|         Delete Sensor          |           Sensor  e2e         |  Integration test   |                      |
|       Store Measurement        |      Measaurement e2e         |  Integration test   |                      |
|  Get Measurements Of A Network |      Measaurement e2e         |  Integration test   |                      |
|    Get Outliers By Network     |      Measaurement e2e         |  Integration test   |                      |
|   Get Measurements By Sensor   |      Measaurement e2e         |  Integration test   |                      |
|     Get Outliers By Sensor     |      Measaurement e2e         |  Integration test   |                      |
|      Get Stats By Network      |      Measaurement e2e         |  Integration test   |                      |
|      Get Stats By Sensor       |      Measaurement e2e         |  Integration test   |                      |
|           Check Path           |      Measaurement e2e         |  Integration test   |                      |
|         Get All Users          |           User   e2e          |  Integration test   |                      |
|            Get User            |           User   e2e          |  Integration test   |                      |
|          Delete User           |           User   e2e          |  Integration test   |                      |


# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
|                FRx                 |         |
|                FRy                 |         |
|                ...                 |         |

## Coverage white box

![Alt Text](images/coverage_wb.png)