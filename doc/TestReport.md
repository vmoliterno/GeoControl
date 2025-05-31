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

|                     Test case name                     |    Object(s) tested     |    Test level    |     Technique used     |
| :----------------------------------------------------: | :---------------------: | :--------------: | :--------------------: |
|                     Create Network                     |   Network Repository    |    Unit test     | WB/ statement coverage |
|                    Get All Networks                    |   Network Repository    |    Unit test     | WB/ statement coverage |
|                  Get Network By Code                   |   Network Repository    |    Unit test     | WB/ statement coverage |
|                     Update Network                     |   Network Repository    |    Unit test     | WB/ statement coverage |
|                     Delete Network                     |   Network Repository    |    Unit test     | WB/ statement coverage |
|                     Create Gateway                     |   Gateway Repository    |    Unit test     | WB/ statement coverage |
|              Get All Gateways By Network               |   Gateway Repository    |    Unit test     | WB/ statement coverage |
|                   Get Gateway By Mac                   |   Gateway Repository    |    Unit test     | WB/ statement coverage |
|                     Update Gateway                     |   Gateway Repository    |    Unit test     | WB/ statement coverage |
|                     Delete Gateway                     |   Gateway Repository    |    Unit test     | WB/ statement coverage |
|                     Create Sensor                      |    Sensor Repository    |    Unit test     | WB/ statement coverage |
|               Get All Sensors By Gateway               |    Sensor Repository    |    Unit test     | WB/ statement coverage |
|                   Get Sensor By Mac                    |    Sensor Repository    |    Unit test     | WB/ statement coverage |
|                     Update Sensor                      |    Sensor Repository    |    Unit test     | WB/ statement coverage |
|                     Delete Sensor                      |    Sensor Repository    |    Unit test     | WB/ statement coverage |
|                   Store Measurement                    | Measurement Repository  |    Unit test     | WB/ statement coverage |
|             Get Measurements Of A Network              | Measurement Repository  |    Unit test     | WB/ statement coverage |
|                Get Outliers By Network                 | Measurement Repository  |    Unit test     | WB/ statement coverage |
|               Get Measurements By Sensor               | Measurement Repository  |    Unit test     | WB/ statement coverage |
|                 Get Outliers By Sensor                 | Measurement Repository  |    Unit test     | WB/ statement coverage |
|                      Create User                       |     User Repository     |    Unit test     | WB/ statement coverage |
|                   Find User By Name                    |     User Repository     |    Unit test     | WB/ statement coverage |
|                      Delete User                       |     User Repository     |    Unit test     | WB/ statement coverage |
|                   Create NetworkDTO                    |     Network Service     |    Unit test     | WB/ statement coverage |
|                 Map Network DTO to DAO                 |     Network Service     |    Unit test     | WB/ statement coverage |
|                   Create GatewayDTO                    |     Gateway Service     |    Unit test     | WB/ statement coverage |
|                 Map Gateway DTO to DAO                 |     Gateway Service     |    Unit test     | WB/ statement coverage |
|                    Create SensorDTO                    |     Sensor Service      |    Unit test     | WB/ statement coverage |
|                 Map Sensor DTO to DAO                  |     Sensor Service      |    Unit test     | WB/ statement coverage |
|                 Create MeasurementDTO                  |   Measurement Service   |    Unit test     | WB/ statement coverage |
|               Map Measurement DTO to DAO               |   Measurement Service   |    Unit test     | WB/ statement coverage |
|                Create Network <br> (ok)                |   Network Controller    | Integration test | WB/ statement coverage |
|               Get All Networks <br> (ok)               |   Network Controller    | Integration test | WB/ statement coverage |
|             Get Network By Code <br> (ok)              |   Network Controller    | Integration test | WB/ statement coverage |
|                Update Network <br> (ok)                |   Network Controller    | Integration test | WB/ statement coverage |
|                Delete Network <br> (ok)                |   Network Controller    | Integration test | WB/ statement coverage |
| Create Gateway <br> (ok, notFoundError, conflictError) |   Gateway Controller    | Integration test | WB/ statement coverage |
|  Get All Gateways By Network <br> (ok, notFoundError)  |   Gateway Controller    | Integration test | WB/ statement coverage |
|      Get Gateway By Mac <br> (ok, notFoundError)       |   Gateway Controller    | Integration test | WB/ statement coverage |
| Update Gateway <br> (ok, notFoundError, conflictError) |   Gateway Controller    | Integration test | WB/ statement coverage |
|        Delete Gateway <br> (ok, notFoundError)         |   Gateway Controller    | Integration test | WB/ statement coverage |
| Create Sensor <br> (ok, notFoundError, conflictError)  |    Sensor Controller    | Integration test | WB/ statement coverage |
|   Get All Sensor By Gateway <br> (ok, notFoundError)   |    Sensor Controller    | Integration test | WB/ statement coverage |
|       Get Sensor By Mac <br> (ok, notFoundError)       |    Sensor Controller    | Integration test | WB/ statement coverage |
| Update Sensor <br> (ok, notFoundError, conflictError)  |    Sensor Controller    | Integration test | WB/ statement coverage |
|         Delete Sensor <br> (ok, notFoundError)         |    Sensor Controller    | Integration test | WB/ statement coverage |
|              Store Measurement <br> (ok)               | Measaurement Controller | Integration test | WB/ statement coverage |
|        Get Measurements Of A Network <br> (ok)         | Measaurement Controller | Integration test | WB/ statement coverage |
|           Get Outliers By Network <br> (ok)            | Measaurement Controller | Integration test | WB/ statement coverage |
|          Get Measurements By Sensor <br> (ok)          | Measaurement Controller | Integration test | WB/ statement coverage |
|            Get Outliers By Sensor <br> (ok)            | Measaurement Controller | Integration test | WB/ statement coverage |
|             Get Stats By Network <br> (ok)             | Measaurement Controller | Integration test | WB/ statement coverage |
|             Get Stats By Sensor <br> (ok)              | Measaurement Controller | Integration test | WB/ statement coverage |
|          Check Path <br> (ok, notFoundError)           | Measaurement Controller | Integration test | WB/ statement coverage |
|                 Create User <br> (ok)                  |     User Controller     | Integration test | WB/ statement coverage |
|                Get All Users <br> (ok)                 |     User Controller     | Integration test | WB/ statement coverage |
|                   Get User <br> (ok)                   |     User Controller     | Integration test | WB/ statement coverage |
|                 Delete User <br> (ok)                  |     User Controller     | Integration test | WB/ statement coverage |
|                     Create Network                     |      Network Route      | Integration test |  BB/ eq partitioning   |
|                    Get All Networks                    |      Network Route      | Integration test |  BB/ eq partitioning   |
|                  Get Network By Code                   |      Network Route      | Integration test |  BB/ eq partitioning   |
|                     Update Network                     |      Network Route      | Integration test |  BB/ eq partitioning   |
|                     Delete Network                     |      Network Route      | Integration test |  BB/ eq partitioning   |
|                     Create Gateway                     |      Gateway Route      | Integration test |  BB/ eq partitioning   |
|              Get All Gateways By Network               |      Gateway Route      | Integration test |  BB/ eq partitioning   |
|                   Get Gateway By Mac                   |      Gateway Route      | Integration test |  BB/ eq partitioning   |
|                     Update Gateway                     |      Gateway Route      | Integration test |  BB/ eq partitioning   |
|                     Delete Gateway                     |      Gateway Route      | Integration test |  BB/ eq partitioning   |
|                     Create Sensor                      |      Sensor Route       | Integration test |  BB/ eq partitioning   |
|               Get All Sensor By Gateway                |      Sensor Route       | Integration test |  BB/ eq partitioning   |
|                   Get Sensor By Mac                    |      Sensor Route       | Integration test |  BB/ eq partitioning   |
|                     Update Sensor                      |      Sensor Route       | Integration test |  BB/ eq partitioning   |
|                     Delete Sensor                      |      Sensor Route       | Integration test |  BB/ eq partitioning   |
|                   Store Measurement                    |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|             Get Measurements Of A Network              |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|                Get Outliers By Network                 |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|               Get Measurements By Sensor               |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|                 Get Outliers By Sensor                 |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|                  Get Stats By Network                  |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|                  Get Stats By Sensor                   |   Measaurement Route    | Integration test |  BB/ eq partitioning   |
|                      Create User                       |       User Route        | Integration test |  BB/ eq partitioning   |
|                     Get All Users                      |       User Route        | Integration test |  BB/ eq partitioning   |
|                        Get User                        |       User Route        | Integration test |  BB/ eq partitioning   |
|                      Delete User                       |       User Route        | Integration test |  BB/ eq partitioning   |
|                     Create Network                     |       Network e2e       | Integration test |  BB/ eq partitioning   |
|                    Get All Networks                    |       Network e2e       | Integration test |  BB/ eq partitioning   |
|                  Get Network By Code                   |       Network e2e       | Integration test |  BB/ eq partitioning   |
|                     Update Network                     |       Network e2e       | Integration test |  BB/ eq partitioning   |
|                     Delete Network                     |       Network e2e       | Integration test |  BB/ eq partitioning   |
|                     Create Gateway                     |       Gateway e2e       | Integration test |  BB/ eq partitioning   |
|              Get All Gateways By Network               |       Gateway e2e       | Integration test |  BB/ eq partitioning   |
|                   Get Gateway By Mac                   |       Gateway e2e       | Integration test |  BB/ eq partitioning   |
|                     Update Gateway                     |       Gateway e2e       | Integration test |  BB/ eq partitioning   |
|                     Delete Gateway                     |       Gateway e2e       | Integration test |  BB/ eq partitioning   |
|                     Create Sensor                      |       Sensor e2e        | Integration test |  BB/ eq partitioning   |
|               Get All Sensor By Gateway                |       Sensor e2e        | Integration test |  BB/ eq partitioning   |
|                   Get Sensor By Mac                    |       Sensor e2e        | Integration test |  BB/ eq partitioning   |
|                     Update Sensor                      |       Sensor e2e        | Integration test |  BB/ eq partitioning   |
|                     Delete Sensor                      |       Sensor e2e        | Integration test |  BB/ eq partitioning   |
|                   Store Measurement                    |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|             Get Measurements Of A Network              |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|                Get Outliers By Network                 |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|               Get Measurements By Sensor               |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|                 Get Outliers By Sensor                 |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|                  Get Stats By Network                  |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|                  Get Stats By Sensor                   |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|                       Check Path                       |    Measaurement e2e     | Integration test |  BB/ eq partitioning   |
|                     Get All Users                      |        User e2e         | Integration test |  BB/ eq partitioning   |
|                        Get User                        |        User e2e         | Integration test |  BB/ eq partitioning   |
|                      Delete User                       |        User e2e         | Integration test |  BB/ eq partitioning   |

# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

|                  Functional Requirement or scenario                   | Test(s) |
| :-------------------------------------------------------------------: | :-----: |
|                        **FR1 Authentication**                         |    2    |
|                        FR1.1 Authenticate user                        |    2    |
|                          **FR2 Manage User**                          |   22    |
|                       FR2.1 Retrieve all users                        |    6    |
|                        FR2.2 Create a new user                        |    6    |
|                    FR2.3 Retrieve a specific user                     |    6    |
|                     FR2.4 Delete a specific user                      |    4    |
|                        **FR3 Manage Networks**                        |   56    |
|                      FR3.1 Retrieve all networks                      |    8    |
|                      FR3.2 Create a new network                       |   11    |
|                   FR3.3 Retrieve a specific network                   |    9    |
|                        FR3.4 Update a network                         |   17    |
|                    FR3.5 Delete a specific network                    |   11    |
|                        **FR4 Manage Gateways**                        |   83    |
|               FR4.1 Retrieve all gateways of a network                |   10    |
|               FR4.2 Create a new gateway for a network                |   20    |
|                   FR4.3 Retrieve a specific gateway                   |   14    |
|                        FR4.4 Update a gateway                         |   23    |
|                    FR4.5 Delete a specific gateway                    |   16    |
|                        **FR5 Manage Sensors**                         |   92    |
|                FR5.1 Retrieve all sensors of a gateway                |   13    |
|                FR5.2 Create a new sensor for a gateway                |   21    |
|                   FR5.3 Retrieve a specific sensor                    |   15    |
|                         FR5.4 Update a sensor                         |   28    |
|                    FR5.5 Delete a specific sensor                     |   15    |
|                      **FR6 Manage measurements**                      |   66    |
| FR6.1 Retrieve measurments for a set of sensors of a specific network |   10    |
| FR6.2 Retrieve statistics for a set of sensors of a specific network  |    8    |
|  FR6.3 Retrieve outliers for a set of sensors of a specific network   |    9    |
|             FR6.4 Store measurments for a specific sensor             |   11    |
|           FR6.5 Retrieve measurments for a specific sensor            |   10    |
|            FR6.6 Retrieve statistics for a specific sensor            |    8    |
|             FR6.7 Retrieve outliers for a specific sensor             |   10    |

## Coverage white box

![Alt Text](images/coverage_wb.png)
