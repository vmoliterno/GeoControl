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
|       Create NetworkDTO   <br>(OK)      |         Network Service       |      Unit test      |                      |
|     Map Network DTO to DAO <br>(OK)     |         Network Service       |      Unit test      |                      |
|       Create GatewayDTO  <br>(OK)        |         Gateway Service       |      Unit test      |                      |
|     Map Gateway DTO to DAO <br>(OK)     |         Gateway Service       |      Unit test      |                      |
|       Create SensorDTO    <br>(OK)     |         Sensor  Service       |      Unit test      |                      |
|     Map Sensor DTO to DAO <br>(OK)      |         Sensor  Service       |      Unit test      |                      |
|     Create MeasurementDTO <br>(OK)      |      Measurement  Service     |      Unit test      |                      |
|   Map Measurement DTO to DAO <br>(OK)   |      Measurement  Service     |      Unit test      |                      |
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
|         Create Network<br> (201,401,403,409)        |         Network  Route        |  Integration test   |                      |
|        Get All Networks<br> (500,200,401)        |         Network  Route        |  Integration test   |                      |
|       Get Network By Code <br>(200,404,401)     |         Network  Route        |  Integration test   |                      |
|         Update Network <br>(204,401,403,404,409)         |         Network  Route        |  Integration test   |                      |
|         Delete Network   <br>(204,401,403,404)      |         Network  Route        |  Integration test   |                      |
|         Create Gateway <br>(201,401,404,403,409)         |         Gateway  Route        |  Integration test   |                      |
|   Get All Gateways By Network<br> (200,401,404,500) |         Gateway  Route        |  Integration test   |                      |
|       Get Gateway By Mac <br>(200,401,404,500)       |         Gateway  Route        |  Integration test   |                      |
|         Update Gateway <br>(204,401,404,500,403,409)        |         Gateway  Route        |  Integration test   |                      |
|         Delete Gateway <br>(204,401,404,403,500)         |         Gateway  Route        |  Integration test   |                      |
|         Create Sensor <br>(201,401,403,409)          |         Sensor   Route        |  Integration test   |                      |
|   Get All Sensor By Gateway <br> (200,401,404)    |         Sensor   Route        |  Integration test   |                      |
|       Get Sensor By Mac  <br>(200,401,404)      |         Sensor   Route        |  Integration test   |                      |
|         Update Sensor <br>(204,404,403,401,409)         |         Sensor   Route        |  Integration test   |                      |
|         Delete Sensor <br>(204,401,403,404)          |         Sensor   Route        |  Integration test   |                      |
|       Store Measurement <br>(201,403)       |     Measaurement Route        |  Integration test   |                      |
| Get  Measurements Of A Network <br>(200,401) |     Measaurement Route        |  Integration test   |                      |
|    Get Outliers By Network   <br>(200,401)  |     Measaurement Route        |  Integration test   |                      |
|   Get Measurements By Sensor <br>(200,401)   |     Measaurement Route        |  Integration test   |                      |
|     Get Outliers By Sensor <br>(200,401)    |     Measaurement Route        |  Integration test   |                      |
|      Get Stats By Network <br>(200,401)     |     Measaurement Route        |  Integration test   |                      |
|      Get Stats By Sensor <br>(200,401)      |     Measaurement Route        |  Integration test   |                      |
|          Create User <br>(201,401,403,409)          |         User     Route        |  Integration test   |                      |
|         Get All Users <br>(200,401,403,500)          |         User     Route        |  Integration test   |                      |
|            Get User <br>(200,401,403,404)           |         User     Route        |  Integration test   |                      |
|          Delete User <br>(204,401,403,404)          |         User     Route        |  Integration test   |                      |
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
|                **FR1                     Authentication**   |      2   |
|                FR1.1                    Authenticate user      |   2   |
|                **FR2                    Manage User**      |           22       |
|                FR2.1                    Retrieve all users      |     6         |
|                FR2.2                    Create a new user      |       6           |
|                FR2.3                    Retrieve a specific user      |  6        |
|                FR2.4                    Delete a  specific user      |    4          |
|                **FR3                    Manage Networks**      |       56             |
|                FR3.1                    Retrieve all networks      |    8       |
|                FR3.2                    Create a new network      |      11             |
|                FR3.3                    Retrieve a specific network      |  9     |
|                FR3.4                    Update a network      |              17       |
|                FR3.5                    Delete a specific network      |       11     |
|                **FR4                    Manage Gateways**      |           83         |
|                FR4.1                    Retrieve all gateways of a network      |  10    |
|                FR4.2                    Create a new gateway for a network      |    20   |
|                FR4.3                    Retrieve a specific gateway      |     14    |
|                FR4.4                    Update a gateway      |                 23      |
|                FR4.5                    Delete a specific gateway      |         16   |
|                **FR5                    Manage Sensors**      |          92         |
|                FR5.1                    Retrieve all sensors of a gateway      |   13    |
|                FR5.2                    Create a new sensor for a gateway      |   21     |
|                FR5.3                    Retrieve a specific sensor      |  15       |
|                FR5.4                    Update a sensor      |          28             |
|                FR5.5                    Delete a specific sensor      |   15             |
|                **FR6                    Manage measurements**      |    66          |
|                FR6.1                    Retrieve measurments for a set of sensors of a specific network      |          10       |
|                FR6.2   Retrieve statistics for a set of sensors of a specific network     |             8           |
|                FR6.3      Retrieve outliers for a set of sensors of a specific network      |      9           |
|                FR6.4    Store measurments for a specific sensor     |              11               |
|                FR6.5                Retrieve measurments for a specific sensor       |                10   |
|                FR6.6    Retrieve statistics for a specific sensor     |                  8           |
|                FR6.7                Retrieve outliers for a specific sensor       |                  10 |

## Coverage white box

![Alt Text](images/coverage_wb.png)